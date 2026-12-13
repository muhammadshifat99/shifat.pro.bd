import { cn } from "@/lib/utils";

/**
 * Scroll-reveal wrapper (server component — no client boundary, so
 * wrapped content is not duplicated into the RSC flight payload).
 * A single RevealObserver in the layout watches all .reveal
 * elements. Hidden state lives in CSS under html.js-reveal, so
 * content stays visible if JS fails.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
}) {
  return (
    <div
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
