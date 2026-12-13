import { ChevronDown } from "lucide-react";
import { TECH_ITEMS } from "@/data/tech-list";

/**
 * "See full stack" toggle (server markup). Interactions lazy-loads
 * the full 65-item grid HTML on first click and toggles it.
 */
export default function TechStackShell() {
  return (
    <>
      <div id="tech-stack-full" aria-hidden="true" className="collapsible">
        <div>
          <div data-full-stack-slot />
        </div>
      </div>
      <button
        type="button"
        data-tech-toggle
        data-more-label={`See full stack (${TECH_ITEMS.length} technologies)`}
        aria-expanded="false"
        aria-controls="tech-stack-full"
        className="pressable inline-flex min-h-11 w-fit cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-primary ring-2 ring-border/20 hover:bg-primary/10 active:bg-primary/15"
      >
        <span data-toggle-label>
          See full stack ({TECH_ITEMS.length} technologies)
        </span>
        <ChevronDown
          data-chevron
          className="size-4 transition-transform duration-300"
          aria-hidden="true"
        />
      </button>
    </>
  );
}
