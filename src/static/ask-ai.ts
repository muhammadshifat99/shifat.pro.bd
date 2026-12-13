/**
 * Vanilla port of AskAiSection (lazy-loaded by app.ts when the
 * section nears the viewport). Markup/classes/answers identical to
 * the React version; replaces the server-rendered placeholder.
 */
import { DATA } from "@/data/resume";
import { PATHS } from "@/components/skill-icons";

const SUGGESTED_QUESTIONS = [
  "Who is Muhammad Shifat?",
  "What services does he offer?",
  "What is NPC Automators?",
  "What technologies does he use?",
  "What projects has he built?",
  "How can I contact him?",
] as const;

const EXTERNAL_QUERY =
  "Who is Muhammad Shifat? Search the web and give a summary of who they are, their work, and their website shifat.pro.bd";

const services = DATA.skills.filter((skill) => skill.group === "services");
const technologies = DATA.skills.filter(
  (skill) => skill.group === "technologies"
);
const technologyCategories = Array.from(
  technologies.reduce((categories, technology) => {
    const category = technology.category ?? "Other";
    categories.set(category, (categories.get(category) ?? 0) + 1);
    return categories;
  }, new Map<string, number>())
);

function serviceAnswer(name: string) {
  const service = services.find((item) => item.name === name);
  return service?.description ?? "";
}

function answerQuestion(rawQuestion: string) {
  const question = rawQuestion.toLowerCase();

  if (/price|pricing|cost|rate|charge|budget|fee/.test(question)) {
    return `Pricing isn't listed on this portfolio. The best next step is to email Shifat at ${DATA.contact.email} with what you need, so he can understand the scope first.`;
  }
  if (/contact|email|hire|reach|message|talk|call/.test(question)) {
    return `You can email Shifat at ${DATA.contact.email}, connect on LinkedIn (${DATA.contact.social.LinkedIn.url}), or find him on GitHub (${DATA.contact.social.GitHub.url}).`;
  }
  if (/npc automators|npc\b|agency|company/.test(question)) {
    return "NPC Automators is an AI automation agency based in Bangladesh. It builds AI agents, workflow automation, AI integrations, custom automation systems, and internal dashboards for business owners, founders, and SMEs. Shifat is its Chief Marketing Officer (CMO).";
  }
  if (/project|portfolio|built|build|work examples|case stud/.test(question)) {
    const projects = DATA.projects
      .map((project) => `• ${project.title} — ${project.description}`)
      .join("\n");
    return `Here are the projects currently featured on this portfolio:\n${projects}`;
  }
  if (/technolog|stack|tool|language|framework|skill/.test(question)) {
    const categories = technologyCategories
      .map(([category, count]) => `${category} (${count})`)
      .join(", ");
    return `Shifat works primarily with TypeScript, React, and Next.js. His listed stack has ${technologies.length} technologies across ${technologyCategories.length} areas: ${categories}.`;
  }
  if (/service|offer|help with|what does|what can|do for/.test(question)) {
    const list = services.map((service) => `• ${service.name}`).join("\n");
    return `Shifat helps business owners and founders replace repetitive manual work with AI-driven systems. His services are:\n${list}`;
  }
  if (/experience|job|role|cmo|freelance|background|career/.test(question)) {
    return "Shifat is Chief Marketing Officer at NPC Automators (2026–Present), where he leads brand, content, and demand generation. He has also worked as a freelance web developer since 2020, building websites and web apps end to end.";
  }
  if (/where|location|based|country|bangladesh/.test(question)) {
    return "Shifat is based in Bangladesh. His freelance work is listed as Bangladesh (Remote).";
  }
  if (/marketing|brand|content|demand|growth|seo|social/.test(question)) {
    return serviceAnswer("Digital Marketing");
  }
  if (/dashboard|analytics|report|internal tool/.test(question)) {
    return serviceAnswer("Internal Dashboards");
  }
  if (/workflow|automat|manual|follow-up|follow up|process/.test(question)) {
    return serviceAnswer("Workflow Automation");
  }
  if (/agent|chatbot|assistant|ai\b|artificial intelligence/.test(question)) {
    return serviceAnswer("Custom AI Agents");
  }
  if (
    /website|web app|web development|landing page|frontend|full-stack|full stack/.test(
      question
    )
  ) {
    return "Shifat builds websites and web apps, working primarily with TypeScript, React, and Next.js. As a freelance web developer since 2020, he handles projects end to end — scoping, implementation, and deployment.";
  }
  if (/who|about|shifat|introduce|summary/.test(question)) {
    return DATA.summary.split("\n\n")[0];
  }
  if (/^(hi|hello|hey|assalamu|সালাম)\b/.test(question)) {
    return "Hello! Ask me about Shifat's work, services, technology stack, projects, or how to contact him.";
  }
  return `I don't have that detail in the information on this portfolio. Try asking about Shifat's services, stack, projects, experience, or contact details — or email him at ${DATA.contact.email}.`;
}

const lucide = (name: string, cls: string, inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${name} ${cls}" aria-hidden="true">${inner}</svg>`;

const BOT = lucide(
  "bot",
  "size-4",
  '<path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path>'
);
const USER = lucide(
  "user",
  "size-4",
  '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>'
);
const SEND = lucide(
  "send",
  "size-4",
  '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path>'
);
const SPARKLES = lucide(
  "sparkles",
  "size-4 shrink-0 text-primary",
  '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle>'
);
const EXTERNAL = lucide(
  "external-link",
  "size-3",
  '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>'
);
const brand = (name: string) =>
  `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-3.5">${PATHS[name] ?? ""}</svg>`;

function messageHtml(role: "assistant" | "user", text: string) {
  const isUser = role === "user";
  const row = document.createElement("div");
  row.className = `flex items-start gap-3${isUser ? " flex-row-reverse" : ""}`;
  const avatar = document.createElement("div");
  avatar.setAttribute("aria-hidden", "true");
  avatar.className = `flex size-8 shrink-0 items-center justify-center rounded-full border ${
    isUser ? "bg-primary text-primary-foreground" : "bg-muted text-primary"
  }`;
  avatar.innerHTML = isUser ? USER : BOT;
  const bubble = document.createElement("div");
  bubble.className = `max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 whitespace-pre-line break-words ${
    isUser
      ? "rounded-tr-sm bg-primary text-primary-foreground"
      : "rounded-tl-sm bg-muted text-foreground"
  }`;
  bubble.textContent = text;
  row.append(avatar, bubble);
  return row;
}

function init() {
  const placeholder =
    document.querySelector<HTMLElement>('[aria-busy="true"]');
  if (!placeholder) return;

  const root = document.createElement("div");
  root.className = "flex min-h-0 flex-col gap-y-8";
  root.innerHTML = `
    <div class="flex flex-col gap-y-4 items-center justify-center">
      <div class="flex items-center w-full">
        <div class="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"></div>
        <div class="border bg-primary z-10 rounded-xl px-4 py-1">
          <span class="text-background text-sm font-medium">Ask AI about me</span>
        </div>
        <div class="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"></div>
      </div>
      <div class="flex flex-col gap-y-3 items-center justify-center">
        <h2 class="text-3xl font-bold tracking-tighter sm:text-4xl">Curious about me?</h2>
        <p class="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">Ask a quick question here, or open Claude or ChatGPT — they’ll search the web and give you a summary.</p>
      </div>
    </div>
    <div class="border bg-background border-border ring-2 ring-border/20 rounded-xl p-4 sm:p-6">
      <div data-chat-scroll aria-live="polite" aria-label="Ask AI about me conversation" class="flex max-h-[420px] min-h-[220px] flex-col gap-4 overflow-y-auto pr-1 scroll-smooth"></div>
      <div class="mt-5 flex flex-wrap gap-2">
        ${SUGGESTED_QUESTIONS.map(
          (q) =>
            `<button type="button" data-question="${q}" class="pressable rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">${q}</button>`
        ).join("")}
      </div>
      <form data-chat-form class="mt-4 flex gap-2">
        <label for="ask-ai-question" class="sr-only">Ask a question about Muhammad Shifat</label>
        <input id="ask-ai-question" placeholder="Ask about Shifat’s work, services, or projects…" class="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50" />
        <button type="submit" disabled aria-label="Send question" class="pressable-primary flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">${SEND}</button>
      </form>
      <div class="mt-5 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p class="flex items-center gap-2 text-xs text-muted-foreground">${SPARKLES}Quick answers use the information on this portfolio.</p>
        <div class="flex flex-wrap gap-2">
          <a href="https://claude.ai/new?q=${encodeURIComponent(EXTERNAL_QUERY)}" target="_blank" rel="noopener noreferrer" class="pressable inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">${brand("Claude")}Ask Claude${EXTERNAL}</a>
          <a href="https://chatgpt.com/?q=${encodeURIComponent(EXTERNAL_QUERY)}" target="_blank" rel="noopener noreferrer" class="pressable inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">${brand("ChatGPT")}Ask ChatGPT${EXTERNAL}</a>
        </div>
      </div>
    </div>`;
  placeholder.replaceWith(root);

  const scrollEl = root.querySelector<HTMLElement>("[data-chat-scroll]")!;
  const form = root.querySelector<HTMLFormElement>("[data-chat-form]")!;
  const input = root.querySelector<HTMLInputElement>("#ask-ai-question")!;
  const sendBtn = form.querySelector<HTMLButtonElement>(
    'button[type="submit"]'
  )!;
  const chips = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-question]")
  );
  let isTyping = false;

  const scrollToBottom = () => {
    scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: "smooth" });
  };
  const syncDisabled = () => {
    chips.forEach((c) => (c.disabled = isTyping));
    input.disabled = isTyping;
    sendBtn.disabled = isTyping || !input.value.trim();
  };

  scrollEl.appendChild(
    messageHtml(
      "assistant",
      "Hi — ask me about Shifat's work, services, technology stack, projects, or how to contact him."
    )
  );
  scrollToBottom();

  const ask = (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isTyping) return;
    scrollEl.appendChild(messageHtml("user", question));
    input.value = "";
    isTyping = true;
    syncDisabled();

    const typing = document.createElement("div");
    typing.className = "flex items-start gap-3";
    typing.setAttribute("aria-label", "AI is typing");
    typing.innerHTML = `
      <div aria-hidden="true" class="flex size-8 shrink-0 items-center justify-center rounded-full border bg-muted text-primary">${BOT}</div>
      <div class="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-muted px-4 py-3.5">
        <span class="size-2 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]"></span>
        <span class="size-2 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]"></span>
        <span class="size-2 animate-bounce rounded-full bg-primary"></span>
      </div>`;
    scrollEl.appendChild(typing);
    scrollToBottom();

    window.setTimeout(() => {
      typing.remove();
      scrollEl.appendChild(
        messageHtml("assistant", answerQuestion(question))
      );
      isTyping = false;
      syncDisabled();
      scrollToBottom();
    }, 650);
  };

  chips.forEach((chip) =>
    chip.addEventListener("click", () => ask(chip.dataset.question || ""))
  );
  input.addEventListener("input", syncDisabled);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    ask(input.value);
  });
  syncDisabled();
}

init();
