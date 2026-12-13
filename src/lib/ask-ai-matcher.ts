import {
  ASK_ANSWERS,
  ASK_FALLBACK,
  type AskAnswer,
} from "@/data/ask-ai-answers";

export interface MatchResult {
  entry: AskAnswer;
  score: number;
  method: "keyword" | "semantic";
}

const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const TRANSFORMERS_CDN =
  "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/+esm";
const SEMANTIC_THRESHOLD = 0.43;

type SemanticState = "idle" | "loading" | "ready" | "failed";
type ProgressHandler = (message: string) => void;

interface SemanticDoc {
  entryIndex: number;
  text: string;
}

const semanticDocs: SemanticDoc[] = [
  ...ASK_ANSWERS.flatMap((entry, entryIndex) =>
    entry.prompts.map((text) => ({ entryIndex, text }))
  ),
  // Out-of-scope anchors: if one wins, semantic matching abstains
  // instead of forcing an unrelated question into the answer bank.
  ...[
    "What is the weather today?",
    "Who won the sports match?",
    "Can he cook food or repair a vehicle?",
    "What is the capital city of a country?",
    "Tell me a joke or a story",
    "Help with homework or an exam answer",
  ].map((text) => ({ entryIndex: -1, text })),
];

let semanticState: SemanticState = "idle";
let worker: Worker | null = null;
let loadPromise: Promise<boolean> | null = null;
let requestId = 0;
const progressHandlers = new Set<ProgressHandler>();
const pending = new Map<
  number,
  {
    resolve: (value: { entryIndex: number; score: number; secondScore: number } | null) => void;
    timer: number;
  }
>();

function notifyProgress(message: string) {
  progressHandlers.forEach((handler) => {
    try {
      handler(message);
    } catch {
      // A UI callback must never break matching.
    }
  });
}

function failSemantic() {
  semanticState = "failed";
  pending.forEach(({ resolve, timer }) => {
    window.clearTimeout(timer);
    resolve(null);
  });
  pending.clear();
  worker?.terminate();
  worker = null;
}

function createWorker() {
  // The model runs in a worker so inference never freezes the page.
  // It is created only after the visitor interacts with the chat;
  // Transformers.js then caches the model in the browser Cache API.
  const source = `
    import { pipeline, env } from ${JSON.stringify(TRANSFORMERS_CDN)};
    env.useBrowserCache = true;
    env.allowLocalModels = false;
    if (env.backends?.onnx?.wasm) {
      env.backends.onnx.wasm.numThreads = 1;
      env.backends.onnx.wasm.proxy = false;
    }
    let extractor = null;
    let vectors = null;
    let entryIndexes = [];
    let dimensions = 0;

    async function load(vectorBuffer) {
      const bytes = new Uint8Array(vectorBuffer);
      const view = new DataView(vectorBuffer);
      const magic = String.fromCharCode(...bytes.slice(0, 4));
      if (magic !== 'ASKV' || view.getUint8(4) !== 1) {
        throw new Error('Unsupported Ask AI vector file');
      }
      dimensions = view.getUint16(5, true);
      const count = view.getUint16(7, true);
      const headerBytes = 41;
      entryIndexes = Array.from(
        new Int16Array(vectorBuffer.slice(headerBytes, headerBytes + count * 2))
      );
      vectors = new Int8Array(
        vectorBuffer.slice(headerBytes + count * 2, headerBytes + count * 2 + count * dimensions)
      );
      if (entryIndexes.length !== count || vectors.length !== count * dimensions) {
        throw new Error('Truncated Ask AI vector file');
      }
      extractor = await pipeline('feature-extraction', ${JSON.stringify(MODEL_ID)}, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: (info) => {
          if (info?.status === 'progress' && typeof info.progress === 'number') {
            self.postMessage({ type: 'progress', progress: info.progress });
          }
        },
      });
    }

    self.onmessage = async (event) => {
      const message = event.data;
      try {
        if (message.type === 'load') {
          await load(message.vectorBuffer);
          self.postMessage({ type: 'ready' });
          return;
        }
        if (message.type === 'match') {
          if (!extractor || !vectors) throw new Error('Semantic model is not ready');
          const output = await extractor([message.question], {
            pooling: 'mean',
            normalize: true,
          });
          const query = output.data;
          let bestIndex = -1;
          let bestScore = -Infinity;
          let secondScore = -Infinity;
          const bestByEntry = new Map();
          for (let docIndex = 0; docIndex < entryIndexes.length; docIndex++) {
            let score = 0;
            const offset = docIndex * dimensions;
            for (let i = 0; i < dimensions; i++) {
              score += (vectors[offset + i] / 127) * query[i];
            }
            const entryIndex = entryIndexes[docIndex];
            if (score > (bestByEntry.get(entryIndex) ?? -Infinity)) {
              bestByEntry.set(entryIndex, score);
            }
          }
          for (const [entryIndex, score] of bestByEntry) {
            if (score > bestScore) {
              secondScore = bestScore;
              bestScore = score;
              bestIndex = entryIndex;
            } else if (score > secondScore) {
              secondScore = score;
            }
          }
          self.postMessage({
            type: 'match-result',
            id: message.id,
            entryIndex: bestIndex,
            score: bestScore,
            secondScore,
          });
        }
      } catch (error) {
        self.postMessage({
          type: 'error',
          id: message.id,
          message: String(error?.message || error),
        });
      }
    };
  `;
  return new Worker(
    URL.createObjectURL(new Blob([source], { type: "text/javascript" })),
    { type: "module" }
  );
}

/**
 * Start downloading/loading the embedding model. Call only from a
 * real chat interaction (chip click, input focus, or submit).
 */
export function preloadAskAiSemantic(onProgress?: ProgressHandler) {
  if (typeof window === "undefined" || semanticState === "failed") {
    return Promise.resolve(false);
  }
  if (onProgress) progressHandlers.add(onProgress);
  if (semanticState === "ready") return Promise.resolve(true);
  if (loadPromise) return loadPromise;

  semanticState = "loading";
  notifyProgress("Loading smarter matching (one-time download)…");

  loadPromise = (async (): Promise<boolean> => {
    let vectorBuffer: ArrayBuffer;
    try {
      const response = await fetch("/ask-ai-vectors.bin", {
        cache: "force-cache",
      });
      if (!response.ok) throw new Error("Ask AI vectors unavailable");
      vectorBuffer = await response.arrayBuffer();
      const expectedHash = new Uint8Array(
        await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(
            JSON.stringify(semanticDocs.map((doc) => doc.text))
          )
        )
      );
      const fileHash = new Uint8Array(vectorBuffer.slice(9, 41));
      if (
        fileHash.length !== expectedHash.length ||
        fileHash.some((byte, index) => byte !== expectedHash[index])
      ) {
        throw new Error("Ask AI vectors are stale");
      }
    } catch {
      failSemantic();
      return false;
    }

    return await new Promise<boolean>((resolve) => {
    try {
      worker = createWorker();
    } catch {
      failSemantic();
      resolve(false);
      return;
    }

    const finish = (ready: boolean) => {
      semanticState = ready ? "ready" : "failed";
      if (!ready) failSemantic();
      resolve(ready);
    };

    worker.onmessage = (event: MessageEvent) => {
      const message = event.data as {
        type?: string;
        id?: number;
        progress?: number;
        entryIndex?: number;
        score?: number;
        secondScore?: number;
      };
      if (message.type === "progress" && typeof message.progress === "number") {
        const percent = Math.max(0, Math.min(100, Math.round(message.progress)));
        notifyProgress(
          `Loading smarter matching (one-time download)… ${percent}%`
        );
      } else if (message.type === "ready") {
        finish(true);
      } else if (message.type === "match-result" && typeof message.id === "number") {
        const waiter = pending.get(message.id);
        if (waiter) {
          pending.delete(message.id);
          window.clearTimeout(waiter.timer);
          waiter.resolve({
            entryIndex: message.entryIndex ?? -1,
            score: message.score ?? -Infinity,
            secondScore: message.secondScore ?? -Infinity,
          });
        }
      } else if (message.type === "error") {
        if (typeof message.id === "number" && pending.has(message.id)) {
          const waiter = pending.get(message.id)!;
          pending.delete(message.id);
          window.clearTimeout(waiter.timer);
          waiter.resolve(null);
        } else if (semanticState === "loading") {
          finish(false);
        }
      }
    };
    worker.onerror = () => {
      if (semanticState === "loading") finish(false);
      else failSemantic();
    };
    worker.postMessage({ type: "load", vectorBuffer }, [vectorBuffer]);
    });
  })();

  return loadPromise;
}

export function getAskAiSemanticState() {
  return semanticState;
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}+.\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function keywordMatch(rawQuestion: string): MatchResult | null {
  const question = ` ${normalize(rawQuestion)} `;

  // Clear buying/contact intents win over generic topic words.
  // Example: "আমার দোকানের জন্য ওয়েবসাইট বানাতে কত খরচ হবে?" is
  // a pricing question, not a general website question.
  const strongIntents: Array<[RegExp, string]> = [
    [
      /\b(price|pricing|cost|quote|rates?|charge|budget|fee|set me back)\b|দাম|খরচ|কত টাকা|বাজেট/,
      "pricing",
    ],
    [
      /\b(email address|contact|reach him|message him)\b|যোগাযোগ|ইমেইল/,
      "contact",
    ],
    [
      /\b(timeline|deadline|how long|delivery time)\b|কতদিন|কত দিন|সময় লাগবে/,
      "timeline",
    ],
  ];
  for (const [pattern, id] of strongIntents) {
    if (pattern.test(question)) {
      const entry = ASK_ANSWERS.find((item) => item.id === id);
      if (entry) return { entry, score: 20, method: "keyword" };
    }
  }

  let best: MatchResult | null = null;
  for (const entry of ASK_ANSWERS) {
    let strongest = 0;
    let additional = 0;
    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalize(keyword);
      if (!normalizedKeyword) continue;
      let weight = 0;
      if (question.includes(` ${normalizedKeyword} `)) {
        weight = normalizedKeyword.includes(" ") ? 5 : 3;
      } else if (
        normalizedKeyword.length >= 5 &&
        question.includes(normalizedKeyword)
      ) {
        weight = 2;
      }
      if (weight > strongest) {
        additional += strongest;
        strongest = weight;
      } else {
        additional += weight;
      }
    }
    let score = strongest + Math.min(2, additional * 0.25);
    // Exact/near-exact prompt wording is a very strong signal.
    for (const prompt of entry.prompts) {
      if (question.trim() === normalize(prompt)) score += 12;
    }
    if (score > 0) score += (entry.priority ?? 0) * 0.35;
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score, method: "keyword" };
    }
  }
  return best;
}

async function semanticMatch(
  question: string,
  timeoutMs: number,
  onProgress?: ProgressHandler
): Promise<MatchResult | null> {
  const ready = await Promise.race([
    preloadAskAiSemantic(onProgress),
    new Promise<boolean>((resolve) =>
      window.setTimeout(() => resolve(false), timeoutMs)
    ),
  ]);
  if (!ready || !worker || semanticState !== "ready") return null;

  const id = ++requestId;
  const result = await new Promise<{
    entryIndex: number;
    score: number;
    secondScore: number;
  } | null>((resolve) => {
    const timer = window.setTimeout(() => {
      pending.delete(id);
      resolve(null);
    }, 5000);
    pending.set(id, { resolve, timer });
    worker?.postMessage({ type: "match", id, question });
  });

  if (!result || result.entryIndex < 0 || result.score < SEMANTIC_THRESHOLD) {
    return null;
  }
  return {
    entry: ASK_ANSWERS[result.entryIndex],
    score: result.score,
    method: "semantic",
  };
}

export async function answerQuestion(
  rawQuestion: string,
  options: {
    onProgress?: ProgressHandler;
    semanticTimeoutMs?: number;
  } = {}
): Promise<string> {
  const question = rawQuestion.trim();
  if (!question) return ASK_FALLBACK;

  const keyword = keywordMatch(question);
  const hasBangla = /[\u0980-\u09FF]/.test(question);

  // The embedding model is English. Bangla and very strong exact
  // keyword intents (price/contact/NPC) should not wait for it.
  if (hasBangla && keyword) return keyword.entry.answer;
  if (keyword && keyword.score >= 8) return keyword.entry.answer;

  const semantic = await semanticMatch(
    question,
    options.semanticTimeoutMs ?? 15000,
    options.onProgress
  );

  if (semantic) {
    // If semantic is uncertain and keywords clearly point elsewhere,
    // trust the explicit words the visitor used.
    if (
      keyword &&
      keyword.entry.id !== semantic.entry.id &&
      semantic.score < 0.46 &&
      keyword.score >= 5
    ) {
      return keyword.entry.answer;
    }
    return semantic.entry.answer;
  }

  return keyword?.entry.answer ?? ASK_FALLBACK;
}
