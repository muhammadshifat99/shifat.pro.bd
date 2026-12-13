import { TECH_ITEMS } from "@/data/tech-list";
import { PATHS } from "@/components/skill-icons";

/**
 * Builds the full 65-technology grid HTML (same markup/classes as
 * the server Core stack). Dynamically imported on first
 * "See full stack" click so the 65 brand-icon paths stay out of
 * the initial HTML/JS.
 */
const FALLBACK_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4"><path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/><path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"/><path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"/><path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/></svg>';

function chip(name: string) {
  const inner = PATHS[name];
  const icon = inner
    ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-4">${inner}</svg>`
    : FALLBACK_ICON;
  return `<li><div class="flex h-11 min-w-0 items-center gap-2.5 rounded-xl border border-border/60 bg-background px-2.5"><span class="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">${icon}</span><span class="truncate text-[13px] font-medium leading-tight text-foreground">${name}</span></div></li>`;
}

export function renderFullStack(): string {
  const categories = Array.from(new Set(TECH_ITEMS.map((i) => i.category)));
  const blocks = categories.map((category) => {
    const items = TECH_ITEMS.filter((i) => i.category === category);
    return `<div class="rounded-2xl border border-border/70 bg-card/60 p-3.5 ring-1 ring-border/20 sm:p-4"><div class="mb-3 flex items-center justify-between gap-2"><h3 class="text-sm font-semibold text-foreground">${category}</h3><span class="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium tabular-nums text-primary">${items.length}</span></div><ul class="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="${category} technologies">${items.map((i) => chip(i.name)).join("")}</ul></div>`;
  });
  return `<div class="flex flex-col gap-3 pb-1">${blocks.join("")}</div>`;
}
