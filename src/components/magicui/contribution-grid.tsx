import { cn } from "@/lib/utils";

/**
 * Animated GitHub-contribution-style dot grid (server markup;
 * canvas logic in lib/contribution-grid.ts; first frame draws
 * immediately, wave ramps in smoothly). Feathered fade is baked
 * into cell alpha (no CSS mask composite cost).
 */
export function ContributionGrid({
  cellSize = 5,
  gap = 4,
  maxOpacity = 0.55,
  seed = 0,
  fadeStart = 0.42,
  fadeEnd = 0.96,
  variant = "pond",
  className,
}: {
  cellSize?: number;
  gap?: number;
  maxOpacity?: number;
  seed?: number;
  fadeStart?: number;
  fadeEnd?: number;
  /** pond = ripple rings (hero); rain = single slow-fading drops (contact) */
  variant?: "pond" | "rain";
  className?: string;
}) {
  return (
    <div
      data-grid
      data-grid-style={variant}
      data-cell-size={cellSize}
      data-gap={gap}
      data-max-opacity={maxOpacity}
      data-seed={seed}
      data-fade-start={fadeStart}
      data-fade-end={fadeEnd}
      className={cn("h-full w-full", className)}
      aria-hidden
    >
      <canvas className="pointer-events-none block" />
    </div>
  );
}
