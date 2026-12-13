import { cn } from "@/lib/utils";

/**
 * Hero text entrance — pure CSS animation (see .hero-fade in
 * globals.css), semantic element via `as` (h1 for the name, p for
 * the subtitle) for SEO/accessibility. Optional substring rendered
 * with the .accent-word NPC-green accent.
 */
export default function BlurFadeText({
  text,
  className,
  highlight,
  delay = 0,
  yOffset = 8,
  as: Tag = "p",
}: {
  text: string;
  className?: string;
  highlight?: string;
  duration?: number;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
  as?: "h1" | "h2" | "p" | "span";
}) {
  return (
    <Tag
      className={cn("hero-fade", className)}
      style={
        {
          "--hero-delay": `${delay}s`,
          "--hero-y": `${-yOffset}px`,
        } as React.CSSProperties
      }
    >
      {highlight && text.includes(highlight) ? (
        <>
          {text.split(highlight)[0]}
          <span className="accent-word">{highlight}</span>
          {text.split(highlight).slice(1).join(highlight)}
        </>
      ) : (
        text
      )}
    </Tag>
  );
}
