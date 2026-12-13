/* eslint-disable @next/next/no-img-element */
import { WORK } from "@/data/plain";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Work experience accordion (server markup; Interactions toggles
 * via data attributes, one open at a time).
 */
export default function WorkSection() {
  return (
    <div className="w-full grid gap-6" data-accordion-group="work">
      {WORK.map((work) => {
        const panelId = `work-panel-${work.company.replace(/\s+/g, "-").toLowerCase()}`;
        return (
          <div
            key={work.company}
            data-accordion-item
            data-open="false"
            className="group w-full grid gap-2"
          >
            <h3>
              <button
                type="button"
                data-accordion-button
                aria-expanded="false"
                aria-controls={panelId}
                className="flex min-h-11 w-full cursor-pointer items-center gap-x-3 justify-between py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
              >
                <span className="flex items-center gap-x-3 flex-1 min-w-0">
                  <img
                    src={work.logoUrl}
                    srcSet={
                      work.logoUrl.endsWith(".png")
                        ? "/work/npc-automators-logo-40.png 40w, /work/npc-automators-logo-80.png 80w"
                        : undefined
                    }
                    sizes="(min-width: 768px) 40px, 32px"
                    alt={`${work.company} logo`}
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none",
                      work.logoDark && "bg-[#050505] p-1.5"
                    )}
                  />
                  <span className="flex-1 min-w-0 gap-0.5 flex flex-col">
                    <span className="font-semibold leading-none flex items-center gap-2">
                      {work.company}
                      <span className="relative inline-flex items-center w-3.5 h-3.5" aria-hidden>
                        <ChevronRight className="absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out translate-x-0 opacity-0 group-hover:translate-x-1 group-hover:opacity-100 group-data-[open=true]:opacity-0 group-data-[open=true]:translate-x-0" />
                        <ChevronDown className="absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200 opacity-0 rotate-0 group-data-[open=true]:opacity-100 group-data-[open=true]:rotate-180" />
                      </span>
                    </span>
                    <span className="font-sans text-sm text-muted-foreground">
                      {work.title}
                    </span>
                  </span>
                </span>
                <span className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                  {work.start} - {work.end}
                </span>
              </button>
            </h3>
            <div id={panelId} aria-hidden="true" className="collapsible">
              <div>
                <p className="ml-13 text-xs sm:text-sm text-muted-foreground">
                  {work.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
