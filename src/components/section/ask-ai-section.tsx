"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, ExternalLink, Send, Sparkles, User } from "lucide-react";

import { DATA } from "@/data/resume";
import { SkillBrandIcon } from "@/components/skill-icons";
import { cn } from "@/lib/utils";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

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

  if (/website|web app|web development|landing page|frontend|full-stack|full stack/.test(question)) {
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

export default function AskAiSection() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi — ask me about Shifat's work, services, technology stack, projects, or how to contact him.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const nextId = useRef(1);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    []
  );

  const ask = (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isTyping) return;

    const userMessage: Message = {
      id: nextId.current++,
      role: "user",
      text: question,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    timeoutRef.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          text: answerQuestion(question),
        },
      ]);
      setIsTyping(false);
    }, 650);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(input);
  };

  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">
              Ask AI about me
            </span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Curious about me?
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
            Ask a quick question here, or open Claude or ChatGPT — they’ll
            search the web and give you a summary.
          </p>
        </div>
      </div>

      <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl p-4 sm:p-6">
        <div
          ref={scrollRef}
          aria-live="polite"
          aria-label="Ask AI about me conversation"
          className="flex max-h-[420px] min-h-[220px] flex-col gap-4 overflow-y-auto pr-1 scroll-smooth"
        >
          {messages.map((message) => {
            const isUser = message.role === "user";
            return (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-3",
                  isUser && "flex-row-reverse"
                )}
              >
                <div
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border",
                    isUser
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-primary"
                  )}
                >
                  {isUser ? (
                    <User className="size-4" />
                  ) : (
                    <Bot className="size-4" />
                  )}
                </div>
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 whitespace-pre-line break-words",
                    isUser
                      ? "rounded-tr-sm bg-primary text-primary-foreground"
                      : "rounded-tl-sm bg-muted text-foreground"
                  )}
                >
                  {message.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-start gap-3" aria-label="AI is typing">
              <div
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full border bg-muted text-primary"
              >
                <Bot className="size-4" />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-muted px-4 py-3.5">
                <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                <span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                <span className="size-2 animate-bounce rounded-full bg-primary" />
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isTyping}
              onClick={() => ask(question)}
              className="pressable rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {question}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <label htmlFor="ask-ai-question" className="sr-only">
            Ask a question about Muhammad Shifat
          </label>
          <input
            id="ask-ai-question"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            disabled={isTyping}
            placeholder="Ask about Shifat’s work, services, or projects…"
            className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            aria-label="Send question"
            className="pressable-primary flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="size-4" />
          </button>
        </form>

        <div className="mt-5 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="size-4 shrink-0 text-primary" />
            Quick answers use the information on this portfolio.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://claude.ai/new?q=${encodeURIComponent(EXTERNAL_QUERY)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <SkillBrandIcon name="Claude" className="size-3.5" />
              Ask Claude
              <ExternalLink className="size-3" />
            </a>
            <a
              href={`https://chatgpt.com/?q=${encodeURIComponent(EXTERNAL_QUERY)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <SkillBrandIcon name="ChatGPT" className="size-3.5" />
              Ask ChatGPT
              <ExternalLink className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
