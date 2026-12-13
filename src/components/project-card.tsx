/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <article
      className={cn(
        "tessel-card tessel-card-hover flex flex-col h-full overflow-hidden",
        className
      )}
    >
      <div className="relative shrink-0 p-2.5 pb-0">
        <Link
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} — open project`}
          className="block overflow-hidden rounded-[1.1rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {video ? (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              width={640}
              height={400}
              className="w-full h-48 object-cover"
            />
          ) : image ? (
            <img
              src={image}
              alt={`${title} project screenshot`}
              width={640}
              height={400}
              loading="lazy"
              decoding="async"
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="w-full h-48 bg-muted" aria-hidden />
          )}
        </Link>
        {links && links.length > 0 && (
          <div className="absolute top-4.5 right-4.5 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} — ${link.type}`}
                className="flex min-h-11 items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs rounded-full bg-black/85 backdrop-blur-sm text-white shadow-md hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          <Link
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="-mr-3 -mt-3 flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <p className="text-xs flex-1 text-pretty font-sans leading-relaxed text-muted-foreground">
          {description}
        </p>
        {tags && tags.length > 0 && (
          <ul className="flex flex-wrap gap-1 mt-auto" aria-label="Tags">
            {tags.map((tag) => (
              <li key={tag}>
                <Badge
                  className="text-[11px] font-medium rounded-full border border-border/70 bg-white/50 dark:bg-white/5 h-6 w-fit px-2.5"
                  variant="outline"
                >
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
