/**
 * Regenerate public/ask-ai-vectors.bin after changing prompts in
 * src/data/ask-ai-answers.ts.
 *
 * This is a maintenance script, not part of the site build. Run it
 * with @huggingface/transformers available, for example:
 *   npm install --no-save @huggingface/transformers@3.8.1
 *   node scripts/generate-ask-ai-vectors.mjs
 * (Remove the temporary install afterwards if you do not want it in
 * package.json/package-lock.json.)
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline, env } from "@huggingface/transformers";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "src/data/ask-ai-answers.ts"), "utf8");

// Extract entries in source order: id followed by its prompts array.
const entries = [];
const entryPattern = /id:\s*"([^"]+)",\s*\n\s*prompts:\s*\[([\s\S]*?)\],/g;
for (const match of source.matchAll(entryPattern)) {
  const prompts = [...match[2].matchAll(/"((?:\\.|[^"\\])*)"/g)].map((item) =>
    JSON.parse(`"${item[1]}"`)
  );
  entries.push({ id: match[1], prompts });
}
if (!entries.length) throw new Error("No Ask AI entries found");

const docs = entries.flatMap((entry, entryIndex) =>
  entry.prompts.map((text) => ({ entryIndex, text }))
);
const guardTexts = [
  "What is the weather today?",
  "Who won the sports match?",
  "Can he cook food or repair a vehicle?",
  "What is the capital city of a country?",
  "Tell me a joke or a story",
  "Help with homework or an exam answer",
];
for (const text of guardTexts) docs.push({ entryIndex: -1, text });

const promptHash = createHash("sha256")
  .update(JSON.stringify(docs.map((doc) => doc.text)))
  .digest();

env.cacheDir = join(root, ".tmp/ask-ai-test/model-cache");
const extractor = await pipeline(
  "feature-extraction",
  "Xenova/all-MiniLM-L6-v2",
  { dtype: "q8", device: "cpu" }
);
const output = await extractor(
  docs.map((doc) => doc.text),
  { pooling: "mean", normalize: true }
);
const [count, dimensions] = output.dims;
if (count !== docs.length) throw new Error("Embedding count mismatch");

const headerBytes = 4 + 1 + 2 + 2 + 32;
const indexBytes = count * 2;
const vectorBytes = count * dimensions;
const buffer = Buffer.alloc(headerBytes + indexBytes + vectorBytes);
buffer.write("ASKV", 0, "ascii");
buffer.writeUInt8(1, 4);
buffer.writeUInt16LE(dimensions, 5);
buffer.writeUInt16LE(count, 7);
promptHash.copy(buffer, 9);
docs.forEach((doc, index) => {
  buffer.writeInt16LE(doc.entryIndex, headerBytes + index * 2);
});
for (let i = 0; i < vectorBytes; i++) {
  const quantized = Math.max(-127, Math.min(127, Math.round(output.data[i] * 127)));
  buffer.writeInt8(quantized, headerBytes + indexBytes + i);
}

const outPath = join(root, "public/ask-ai-vectors.bin");
writeFileSync(outPath, buffer);
console.log(
  `Wrote ${outPath}: ${entries.length} answers, ${count} docs, ${dimensions} dims, ${buffer.length} bytes`
);
