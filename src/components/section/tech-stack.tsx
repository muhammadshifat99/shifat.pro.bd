import { Component } from "lucide-react";
import { SkillBrandIcon, hasBrandIcon } from "@/components/skill-icons";
import { TECH_ITEMS } from "@/data/tech-list";
import Reveal from "@/components/reveal";

// Core, most client-relevant technologies shown by default so
// non-technical visitors don't face a wall of 65 chips.
export const HIGHLIGHTS = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "WordPress",
  "PostgreSQL",
  "Supabase",
  "React Native",
  "Python",
  "JavaScript",
  "Vercel",
  "Cloudflare",
  "Docker",
  "GitHub",
  "Claude",
  "ChatGPT",
  "Figma",
];

export function TechChip({ name }: { name: string }) {
  return (
    <div className="flex h-11 min-w-0 items-center gap-2.5 rounded-xl border border-border/60 bg-background px-2.5">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        {hasBrandIcon(name) ? (
          <SkillBrandIcon name={name} className="size-4" />
        ) : (
          <Component className="size-4" />
        )}
      </span>
      <span className="truncate text-[13px] font-medium leading-tight text-foreground">
        {name}
      </span>
    </div>
  );
}

/** Server-rendered "Core stack" highlights card (no client JS). */
export function CoreStack() {
  const highlights = HIGHLIGHTS.map((name) =>
    TECH_ITEMS.find((item) => item.name === name)
  ).filter(Boolean);
  return (
    <Reveal delay={60}>
      <div className="rounded-2xl border border-border/70 bg-card/60 p-3.5 ring-1 ring-border/20 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground">Core stack</h3>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#1b5e43] dark:text-primary">
            {highlights.length} of {TECH_ITEMS.length}
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Core technologies">
          {highlights.map((item) => (
            <li key={item!.name}>
              <TechChip name={item!.name} />
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
