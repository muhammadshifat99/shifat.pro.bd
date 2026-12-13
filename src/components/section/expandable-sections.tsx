import {
  Blocks,
  Bot,
  ChevronDown,
  Globe,
  LayoutDashboard,
  Megaphone,
  Workflow,
} from "lucide-react";
import { SERVICES } from "@/data/plain";
import Reveal from "@/components/reveal";

const SERVICE_ICONS = {
  globe: Globe,
  bot: Bot,
  workflow: Workflow,
  blocks: Blocks,
  dashboard: LayoutDashboard,
  megaphone: Megaphone,
} as const;

/**
 * Server-rendered expandables; Interactions (vanilla JS) toggles
 * them via data attributes — no per-section client components.
 * Collapsible content stays in the DOM for SEO.
 */
export function AboutExpandable({ summary }: { summary: string }) {
  const paragraphs = summary.split(/\n\n+/).filter(Boolean);
  const [first, ...rest] = paragraphs;
  return (
    <div className="flex flex-col gap-y-3">
      <div className="max-w-full text-pretty font-sans leading-relaxed text-muted-foreground">
        <p>{first}</p>
        <div id="about-more" aria-hidden="true" className="collapsible">
          <div>
            <div className="flex flex-col gap-y-3 pt-3">
              {rest.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      {rest.length > 0 && (
        <button
          type="button"
          data-toggle="about-more"
          data-more-label="See more"
          aria-expanded="false"
          aria-controls="about-more"
          className="pressable inline-flex min-h-11 w-fit cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-primary ring-2 ring-border/20 hover:bg-primary/10 active:bg-primary/15"
        >
          <span data-toggle-label>See more</span>
          <ChevronDown
            data-chevron
            className="size-4 transition-transform duration-300"
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

/**
 * "What I do" services accordion: full-width tappable rows that
 * expand in place, one open at a time, first open by default.
 */
export function ServicesAccordion() {
  return (
    <div className="flex flex-col gap-2" data-accordion-group="services">
      {SERVICES.map((item, index) => {
        const open = index === 0;
        const panelId = `service-panel-${index}`;
        const Icon = SERVICE_ICONS[item.icon];
        return (
          <Reveal key={item.name} delay={index * 70}>
            <div
              data-accordion-item
              data-open={open ? "true" : "false"}
              className="group overflow-hidden rounded-xl border bg-background ring-2 transition-colors border-border ring-border/20 data-[open=true]:border-primary/40 data-[open=true]:ring-primary/15"
            >
              <button
                type="button"
                data-accordion-button
                aria-expanded={open}
                aria-controls={panelId}
                className="pressable flex min-h-14 w-full cursor-pointer items-center gap-3 px-3 py-2 text-left hover:bg-primary/5 active:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset group-data-[open=true]:bg-primary/5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold text-foreground sm:text-[15px]">
                  {item.name}
                </span>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors border-border text-muted-foreground group-data-[open=true]:border-primary/40 group-data-[open=true]:bg-primary/10 group-data-[open=true]:text-primary">
                  <ChevronDown
                    className="size-4 transition-transform duration-300 group-data-[open=true]:rotate-180"
                    aria-hidden="true"
                  />
                </span>
              </button>
              <div
                id={panelId}
                aria-hidden={!open}
                className={open ? "collapsible open" : "collapsible"}
              >
                <div>
                  <p className="px-3 pb-4 pl-[60px] pr-4 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
