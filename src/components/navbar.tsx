"use client";

import { cn } from "@/lib/utils";
import {
  FolderOpen,
  Home,
  Mail,
  MessageCircle,
  Moon,
  Sun,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";

// Only the three nav social icons live here (copied from icons.tsx)
// so the full icon set stays out of the initial bundle.
type NavIconProps = React.HTMLAttributes<SVGElement>;
const LinkedInIcon = (props: NavIconProps) => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>LinkedIn</title>
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
);
const GitHubIcon = (props: NavIconProps) => (
  <svg
      viewBox="0 0 438.549 438.549"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      {...props}
    >
      <title>GitHub</title>
      <path
        fill="currentColor"
        d="M409.132 114.573c-19.608-33.596-46.205-60.194-79.798-79.8-33.598-19.607-70.277-29.408-110.063-29.408-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8C9.803 148.168 0 184.854 0 224.63c0 47.78 13.94 90.745 41.827 128.906 27.884 38.164 63.906 64.572 108.063 79.227 5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562 0-.571-.049-5.708-.144-15.417a2549.81 2549.81 0 01-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999-6.854-1.231-13.229-4.086-19.13-8.559-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559-4.093-5.331-8.232-8.945-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429-1.142-1.331-1.997-2.663-2.568-3.997-.572-1.335-.098-2.43 1.427-3.289 1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851 5.614 3.806 10.229 8.754 13.846 14.842 4.38 7.806 9.657 13.754 15.846 17.847 6.184 4.093 12.419 6.136 18.699 6.136 6.28 0 11.704-.476 16.274-1.423 4.565-.952 8.848-2.383 12.847-4.285 1.713-12.758 6.377-22.559 13.988-29.41-10.848-1.14-20.601-2.857-29.264-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.979-3.901-12.374-5.852-26.648-5.852-42.826 0-23.035 7.52-42.637 22.557-58.817-7.044-17.318-6.379-36.732 1.997-58.24 5.52-1.715 13.706-.428 24.554 3.853 10.85 4.283 18.794 7.952 23.84 10.994 5.046 3.041 9.089 5.618 12.135 7.708 17.705-4.947 35.976-7.421 54.818-7.421s37.117 2.474 54.823 7.421l10.849-6.849c7.419-4.57 16.18-8.758 26.262-12.565 10.088-3.805 17.802-4.853 23.134-3.138 8.562 21.509 9.325 40.922 2.279 58.24 15.036 16.18 22.559 35.787 22.559 58.817 0 16.178-1.958 30.497-5.853 42.966-3.9 12.471-8.941 22.457-15.125 29.979-6.191 7.521-13.901 13.85-23.131 18.986-9.232 5.14-18.182 8.85-26.84 11.136-8.662 2.286-18.415 4.004-29.263 5.146 9.894 8.562 14.842 22.077 14.842 40.539v60.237c0 3.422 1.19 6.279 3.572 8.562 2.379 2.279 6.136 2.95 11.276 1.995 44.163-14.653 80.185-41.062 108.068-79.226 27.88-38.161 41.825-81.126 41.825-128.906-.01-39.771-9.818-76.454-29.414-110.049z"
      ></path>
    </svg>
);
import { useCallback, useEffect, useRef, useState } from "react";

// Bottom pill dock in the spirit of Code & Chill's "Tessel" reel:
// dark charcoal pill in both modes, icon buttons, NPC-green active
// segment that slides to the active section (scroll-spy), icon
// cluster appended (socials, theme, sound). Sound is default OFF,
// lazy-loaded on first tap, never autoplays. Ambient loop is very
// faint; nav clicks play a clear soft click while sound is ON.
const SECTIONS = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "contact", label: "Contact", icon: MessageCircle },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export default function Navbar() {
  const [active, setActive] = useState<SectionId>("hero");
  const [seg, setSeg] = useState<{ x: number; w: number }>({ x: 4, w: 44 });
  const [soundOn, setSoundOn] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Theme: initial class set by inline head script (localStorage,
  // default light). Toggle spreads a circle-blur view transition
  // from the button itself, like shifat.pro.bd's toggle.
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClick();
    const next = isDark ? "light" : "dark";
    const apply = () => {
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
      setIsDark(next === "dark");
    };
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (reduced || !doc.startViewTransition) {
      apply();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty(
      "--theme-vt-origin",
      `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`
    );
    root.dataset.themeVt = "circle-blur";
    doc
      .startViewTransition(apply)
      .finished.finally(() => {
        delete root.dataset.themeVt;
      });
  };
  const btnRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>(
    {}
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const clickBufferRef = useRef<AudioBuffer | null>(null);
  const clickLoadRef = useRef<Promise<void> | null>(null);
  const soundOnRef = useRef(false);
  soundOnRef.current = soundOn;
  // While a click-initiated smooth scroll is travelling, the spy is
  // locked so intermediate sections can't steal the active state.
  const spyLockRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);
  const lockCapRef = useRef<number | null>(null);

  const measure = useCallback(() => {
    const btn = btnRefs.current[active];
    if (btn) setSeg({ x: btn.offsetLeft, w: btn.offsetWidth });
  }, [active]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    // Desktop labels widen buttons once fonts settle — re-measure.
    document.fonts?.ready.then(measure).catch(() => {});
    const t = window.setTimeout(measure, 350);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(t);
    };
  }, [measure]);

  // Scroll-spy by scroll position (not intersection bands — the old
  // middle-band observer marked About active at the page top because
  // the short hero let About cross the band).
  useEffect(() => {
    const computeActive = (): SectionId => {
      const y = window.scrollY;
      if (y < 80) return "hero";
      const doc = document.documentElement;
      if (y + window.innerHeight >= doc.scrollHeight - 80) return "contact";
      const line = y + window.innerHeight * 0.35;
      let current: SectionId = "hero";
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= line) current = id;
      }
      return current;
    };

    const unlock = () => {
      spyLockRef.current = false;
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      if (lockCapRef.current) window.clearTimeout(lockCapRef.current);
      settleTimerRef.current = null;
      lockCapRef.current = null;
    };

    const onScroll = () => {
      if (spyLockRef.current) {
        // Wait for the smooth scroll to settle, then unlock WITHOUT
        // recomputing — the clicked item stays active until the user
        // scrolls again.
        if (settleTimerRef.current)
          window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(unlock, 180);
        return;
      }
      setActive(computeActive());
    };

    // A manual wheel/touch during click-travel cancels the lock so
    // the spy immediately follows the user's own scrolling.
    const onManual = () => {
      if (spyLockRef.current) {
        unlock();
        setActive(computeActive());
      }
    };

    setActive(computeActive());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onManual, { passive: true });
    window.addEventListener("touchstart", onManual, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onManual);
      window.removeEventListener("touchstart", onManual);
      unlock();
    };
  }, []);

  // Pause ambient sound when the tab is hidden; resume on return
  // only if the user had turned it on.
  useEffect(() => {
    const onVis = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) audio.pause();
      else if (soundOnRef.current) void audio.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Wood-tick UI click (user-picked sample): fetched + decoded once
  // on first sound-on, then played from the in-memory buffer — no
  // per-click network fetch. Only while sound is ON.
  const loadClick = useCallback((): Promise<void> => {
    if (clickBufferRef.current) return Promise.resolve();
    clickLoadRef.current ??= (async () => {
      try {
        ctxRef.current ??= new AudioContext();
        const res = await fetch("/click-wood-tick.mp3");
        const data = await res.arrayBuffer();
        clickBufferRef.current = await ctxRef.current.decodeAudioData(data);
      } catch {
        /* sound is decorative only */
        clickLoadRef.current = null;
      }
    })();
    return clickLoadRef.current;
  }, []);

  const playClick = useCallback(() => {
    if (!soundOnRef.current) return;
    try {
      const ctx = ctxRef.current;
      const buffer = clickBufferRef.current;
      if (!ctx || !buffer) {
        void loadClick();
        return;
      }
      void ctx.resume();
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      // Sample peaks at ~-11.7 dB; 0.6 keeps it soft, never louder
      // than the sample the user picked.
      gain.gain.value = 0.6;
      source.connect(gain).connect(ctx.destination);
      source.start();
    } catch {
      /* sound is decorative only */
    }
  }, [loadClick]);

  const goTo = (id: SectionId) => {
    setActive(id);
    playClick();
    spyLockRef.current = true;
    if (lockCapRef.current) window.clearTimeout(lockCapRef.current);
    // Safety cap: never stay locked longer than the travel can take.
    lockCapRef.current = window.setTimeout(() => {
      spyLockRef.current = false;
    }, 2500);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    if (reduced) spyLockRef.current = false;
  };

  const toggleSound = () => {
    if (!audioRef.current) {
      const audio = new Audio("/ambient-loop.mp3");
      audio.loop = true;
      audio.preload = "auto";
      audioRef.current = audio;
    }
    const audio = audioRef.current;
    // Barely-there background presence — faint even at full volume.
    audio.volume = 0.015;
    if (soundOn) {
      playClick();
      audio.pause();
      setSoundOn(false);
      soundOnRef.current = false;
      try {
        localStorage.setItem("shifat-sound", "off");
      } catch {}
    } else {
      void audio
        .play()
        .then(async () => {
          setSoundOn(true);
          soundOnRef.current = true;
          await loadClick();
          playClick();
          try {
            localStorage.setItem("shifat-sound", "on");
          } catch {}
        })
        .catch(() => setSoundOn(false));
    }
  };

  const socials: Array<
    [string, { url: string; icon: React.ComponentType<{ className?: string }> }]
  > = [
    ["LinkedIn", { url: "https://linkedin.com/in/muhammadshifat99", icon: LinkedInIcon }],
    ["GitHub", { url: "https://github.com/muhammadshifat99", icon: GitHubIcon }],
    ["Email", { url: "mailto:muhammadshifat@yahoo.com", icon: Mail }],
  ];

  const iconBtn =
    "pressable-dark relative flex size-11 shrink-0 items-center justify-center rounded-full text-neutral-300 hover:z-20 hover:bg-white/10 hover:text-white active:bg-white/15 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43C98A] max-[559px]:-mx-[2px] max-[380px]:-mx-[5px]";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-2">
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative flex max-w-full items-center rounded-full border border-white/10 bg-[#171c1a]/95 p-1 shadow-[0_18px_44px_-12px_rgba(0,0,0,0.55),0_4px_14px_rgba(0,0,0,0.3)]"
      >
        {/* Sliding active segment */}
        {(
          <span
            aria-hidden
            className="absolute top-1 left-0 h-11 rounded-full bg-[#29835F] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_16px_-6px_rgba(41,131,95,0.8)] transition-[transform,width] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ width: seg.w, transform: `translateX(${seg.x}px)` }}
          />
        )}
        {SECTIONS.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            ref={(el) => {
              btnRefs.current[id] = el;
            }}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              goTo(id);
            }}
            aria-label={label}
            title={label}
            aria-current={active === id ? "true" : undefined}
            data-nav-id={id}
            className={cn(
              "pressable-dark relative z-10 flex size-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43C98A] max-[559px]:-mx-[2px] max-[380px]:-mx-[5px] md:h-11 md:w-auto md:px-3.5",
              active === id
                ? "text-white"
                : "text-neutral-300 hover:text-white active:opacity-70"
            )}
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            <span className="hidden text-sm font-medium md:inline">
              {label}
            </span>
          </a>
        ))}
        <span aria-hidden className="mx-0.5 h-6 w-px shrink-0 bg-white/15 min-[560px]:mx-1" />
        {socials.map(([name, social]) => {
          const Icon = social.icon;
          const isExternal = social.url.startsWith("http");
          return (
            <a
              key={name}
              href={social.url}
              aria-label={name}
              title={name}
              onClick={playClick}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className={cn(iconBtn, name === "Email" && "max-[559px]:hidden")}
            >
              <Icon className="size-[18px]" />
            </a>
          );
        })}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
          className="pressable-dark relative flex size-11 shrink-0 items-center justify-center rounded-full text-neutral-300 hover:z-20 hover:bg-white/10 hover:text-white active:bg-white/15 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43C98A] max-[559px]:-mx-[2px] max-[380px]:-mx-[5px]"
        >
          <span className="relative block size-5" aria-hidden="true">
            <Moon
              className={cn(
                "absolute inset-0 size-5 transition-all duration-300",
                isDark
                  ? "scale-50 opacity-0 blur-[2px]"
                  : "scale-100 opacity-100 blur-0"
              )}
            />
            <Sun
              className={cn(
                "absolute inset-0 size-5 transition-all duration-300",
                isDark
                  ? "scale-100 opacity-100 blur-0"
                  : "scale-50 opacity-0 blur-[2px]"
              )}
            />
          </span>
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
          title={soundOn ? "Sound off" : "Sound on"}
          aria-pressed={soundOn}
          className={cn(iconBtn, soundOn && "bg-white/10 text-[#43C98A]")}
        >
          {soundOn ? (
            <Volume2 className="size-[18px]" aria-hidden />
          ) : (
            <VolumeX className="size-[18px]" aria-hidden />
          )}
        </button>
      </nav>
    </div>
  );
}
