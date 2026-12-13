import { cn } from "@/lib/utils";

/**
 * Hero entrance fade — pure CSS animation (see .hero-fade in
 * globals.css) so it runs before hydration and never gates LCP on
 * JS. Replaces the old motion-based version; same visual.
 */
export default function BlurFade({
  children,
  className,
  delay = 0,
  yOffset = 6,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}) {
  return (
    <div
      className={cn("hero-fade", className)}
      style={
        {
          "--hero-delay": `${0.04 + delay}s`,
          "--hero-y": `${yOffset}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
