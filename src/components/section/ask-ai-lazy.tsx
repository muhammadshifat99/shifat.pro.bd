"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lazy shell for the Ask AI chat: heading + placeholder are
 * server-rendered (SEO/AEO + no layout shift), the chat code
 * (answers data + icons) loads only when the section nears the
 * viewport, keeping it out of the initial bundle/TBT.
 */
export default function AskAiLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [Chat, setChat] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const load = () => {
      import("@/components/section/ask-ai-section").then((mod) => {
        if (!cancelled) setChat(() => mod.default);
      });
    };
    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "800px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  if (Chat) return <Chat />;

  return (
    <div ref={ref} className="flex min-h-0 flex-col gap-y-8" aria-busy="true">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">
              Ask AI about me
            </span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Curious about me?
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
            Ask a quick question here, or open Claude or ChatGPT — they’ll
            search the web and give you a summary.
          </p>
        </div>
      </div>
      <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl p-4 sm:p-6">
        <div className="min-h-[220px]" />
        <div className="mt-5 h-11 rounded-xl bg-muted/60" aria-hidden />
      </div>
    </div>
  );
}
