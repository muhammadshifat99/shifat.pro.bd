/**
 * Vanilla-JS runtime for the staticized export (scripts/staticize.mjs
 * strips the Next.js/React runtime from the exported HTML and loads
 * this file instead). Behavior is a 1:1 port of the React components
 * it replaces: Navbar (scroll-spy pill nav, theme reveal from the
 * button, sound default-off + wood-tick click) and Interactions
 * (scroll-reveal, Dynamic-Island status, stat count-up, accordions,
 * toggles, lazy full-stack, contribution grids, lazy Ask AI).
 */
import { initContributionGrid } from "@/lib/contribution-grid";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Navbar ---------------- */

const SECTIONS = ["hero", "about", "projects", "contact"] as const;
type SectionId = (typeof SECTIONS)[number];

const VOLUME_X =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-x size-[18px]" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><line x1="22" x2="16" y1="9" y2="15"></line><line x1="16" x2="22" y1="9" y2="15"></line></svg>';
const VOLUME_2 =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-2 size-[18px]" aria-hidden="true"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><path d="M16 9a5 5 0 0 1 0 6"></path><path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path></svg>';

function initNavbar(): (() => void) | undefined {
  const nav = document.querySelector<HTMLElement>('nav[aria-label="Primary"]');
  if (!nav) return undefined;
  const segment = nav.querySelector<HTMLElement>(":scope > span[aria-hidden]");
  const buttons = new Map<SectionId, HTMLAnchorElement>();
  nav
    .querySelectorAll<HTMLAnchorElement>("[data-nav-id]")
    .forEach((btn) => buttons.set(btn.dataset.navId as SectionId, btn));
  const themeBtn = nav.querySelector<HTMLButtonElement>(
    'button[aria-label^="Switch to"]'
  );
  const soundBtn = nav.querySelector<HTMLButtonElement>(
    "button[aria-pressed]"
  );

  let active: SectionId = "hero";
  let soundOn = false;
  let isDark = document.documentElement.classList.contains("dark");
  let audio: HTMLAudioElement | null = null;
  let ctx: AudioContext | null = null;
  let clickBuffer: AudioBuffer | null = null;
  let clickLoad: Promise<void> | null = null;
  let spyLock = false;
  let settleTimer: number | null = null;
  let lockCap: number | null = null;

  const measure = () => {
    const btn = buttons.get(active);
    if (btn && segment) {
      const w = btn.offsetWidth;
      const x = btn.offsetLeft;
      segment.style.width = `${w}px`;
      segment.style.transform = `translateX(${x}px)`;
    }
  };

  const setActive = (id: SectionId) => {
    if (id === active) {
      measure();
      return;
    }
    active = id;
    buttons.forEach((btn, key) => {
      const on = key === id;
      btn.classList.toggle("text-white", on);
      btn.classList.toggle("text-neutral-300", !on);
      btn.classList.toggle("hover:text-white", !on);
      btn.classList.toggle("active:opacity-70", !on);
      if (on) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
    measure();
  };

  const loadClick = (): Promise<void> => {
    if (clickBuffer) return Promise.resolve();
    clickLoad ??= (async () => {
      try {
        ctx ??= new AudioContext();
        const res = await fetch("/click-wood-tick.mp3");
        const data = await res.arrayBuffer();
        clickBuffer = await ctx.decodeAudioData(data);
      } catch {
        clickLoad = null;
      }
    })();
    return clickLoad;
  };

  const playClick = () => {
    if (!soundOn) return;
    try {
      if (!ctx || !clickBuffer) {
        void loadClick();
        return;
      }
      void ctx.resume();
      const source = ctx.createBufferSource();
      source.buffer = clickBuffer;
      const gain = ctx.createGain();
      gain.gain.value = 0.6;
      source.connect(gain).connect(ctx.destination);
      source.start();
    } catch {
      /* decorative */
    }
  };

  const computeActive = (): SectionId => {
    const y = window.scrollY;
    if (y < 80) return "hero";
    const doc = document.documentElement;
    if (y + window.innerHeight >= doc.scrollHeight - 80) return "contact";
    const line = y + window.innerHeight * 0.35;
    let current: SectionId = "hero";
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= line) current = id;
    }
    return current;
  };

  const unlock = () => {
    spyLock = false;
    if (settleTimer) window.clearTimeout(settleTimer);
    if (lockCap) window.clearTimeout(lockCap);
    settleTimer = null;
    lockCap = null;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (spyLock) {
        if (settleTimer) window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(unlock, 180);
        return;
      }
      setActive(computeActive());
    },
    { passive: true }
  );
  const onManual = () => {
    if (spyLock) {
      unlock();
      setActive(computeActive());
    }
  };
  window.addEventListener("wheel", onManual, { passive: true });
  window.addEventListener("touchstart", onManual, { passive: true });
  window.addEventListener("resize", measure);
  document.fonts?.ready.then(measure).catch(() => {});
  window.setTimeout(measure, 350);

  buttons.forEach((btn, id) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      setActive(id);
      playClick();
      spyLock = true;
      if (lockCap) window.clearTimeout(lockCap);
      lockCap = window.setTimeout(() => {
        spyLock = false;
      }, 2500);
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      if (reduced) spyLock = false;
    });
  });

  nav
    .querySelectorAll<HTMLAnchorElement>("a[href]:not([data-nav-id])")
    .forEach((a) => {
    a.addEventListener("click", playClick);
  });

  const syncThemeBtn = () => {
    if (!themeBtn) return;
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeBtn.title = isDark ? "Light mode" : "Dark mode";
    const [moon, sun] = themeBtn.querySelectorAll("svg");
    const setIcon = (el: SVGElement | undefined, on: boolean) => {
      if (!el) return;
      el.classList.toggle("scale-50", !on);
      el.classList.toggle("opacity-0", !on);
      el.classList.toggle("blur-[2px]", !on);
      el.classList.toggle("scale-100", on);
      el.classList.toggle("opacity-100", on);
      el.classList.toggle("blur-0", on);
    };
    setIcon(moon, !isDark);
    setIcon(sun, isDark);
  };
  syncThemeBtn();

  themeBtn?.addEventListener("click", () => {
    playClick();
    const next = isDark ? "light" : "dark";
    const apply = () => {
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
      isDark = next === "dark";
      syncThemeBtn();
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (reduced || !doc.startViewTransition || !themeBtn) {
      apply();
      return;
    }
    const rect = themeBtn.getBoundingClientRect();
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
  });

  const syncSoundBtn = () => {
    if (!soundBtn) return;
    soundBtn.setAttribute(
      "aria-label",
      soundOn ? "Turn sound off" : "Turn sound on"
    );
    soundBtn.title = soundOn ? "Sound off" : "Sound on";
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    soundBtn.classList.toggle("bg-white/10", soundOn);
    soundBtn.classList.toggle("text-[#43C98A]", soundOn);
    soundBtn.innerHTML = soundOn ? VOLUME_2 : VOLUME_X;
  };

  soundBtn?.addEventListener("click", () => {
    if (!audio) {
      audio = new Audio("/ambient-loop.mp3");
      audio.loop = true;
      audio.preload = "auto";
    }
    audio.volume = 0.015;
    if (soundOn) {
      playClick();
      audio.pause();
      soundOn = false;
      syncSoundBtn();
      try {
        localStorage.setItem("shifat-sound", "off");
      } catch {}
    } else {
      void audio
        .play()
        .then(async () => {
          soundOn = true;
          syncSoundBtn();
          await loadClick();
          playClick();
          try {
            localStorage.setItem("shifat-sound", "on");
          } catch {}
        })
        .catch(() => {
          soundOn = false;
          syncSoundBtn();
        });
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden) audio.pause();
    else if (soundOn) void audio.play().catch(() => {});
  });

  // Initial active state + segment measure read layout; defer to
  // idle so they never block first paint (SSR defaults are correct
  // at the top of the page, where loads normally land).
  idle(() => {
    setActive(computeActive());
    measure();
  });

  return playClick;
}

/* ---------------- Hero CTA ---------------- */

function initHeroCta(playClick?: () => void) {
  const wrap = document.querySelector<HTMLElement>("[data-hero-cta]");
  if (!wrap) return;

  wrap.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
    el.addEventListener("click", () => playClick?.());
  });

  const scrollLink = wrap.querySelector<HTMLAnchorElement>(
    "[data-smooth-scroll]"
  );
  scrollLink?.addEventListener("click", (e) => {
    const target = document.getElementById(
      scrollLink.dataset.smoothScroll || ""
    );
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    try {
      history.replaceState(null, "", `#${target.id}`);
    } catch {}
  });

  const copyBtn = wrap.querySelector<HTMLButtonElement>("[data-copy-email]");
  const copyLabel = copyBtn?.querySelector<HTMLElement>("[data-copy-label]");
  let copyTimer: number | null = null;
  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.copyEmail || "";
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      // Fallback for older browsers / non-secure contexts.
      try {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        ta.remove();
      } catch {}
    }
    if (copyLabel) copyLabel.textContent = ok ? "Copied ✓" : email;
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      if (copyLabel) copyLabel.textContent = "Copy email";
    }, 2000);
  });
}

function idle(cb: () => void) {
  const ric = (
    window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
    }
  ).requestIdleCallback;
  if (ric) ric(cb, { timeout: 1500 });
  else window.setTimeout(cb, 300);
}

/* ---------------- Interactions ---------------- */

function initDeferred() {
  const statRow = document.querySelector<HTMLElement>("[data-stat-row]");
  if (statRow && !reduced && "IntersectionObserver" in window) {
      const counters = Array.from(
        statRow.querySelectorAll<HTMLElement>("[data-count]:not([data-countdown])")
      ).map((el) => ({ el, target: Number(el.dataset.count || 0) }));
      counters.forEach(({ el }) => (el.textContent = "0"));
      // "Working since": count DOWN from the visitor's current year
      // (device date, so 2027 starts at 2027) to 2020, slow enough
      // to read each year, ease-out landing.
      const cdEl = statRow.querySelector<HTMLElement>("[data-countdown]");
      const cdTarget = cdEl ? Number(cdEl.dataset.count || 2020) : 2020;
      const cdFrom = Math.max(cdTarget, new Date().getFullYear());
      if (cdEl) cdEl.textContent = String(cdFrom);
      const statIo = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          statIo.disconnect();
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / 1400);
            const eased = 1 - Math.pow(1 - t, 4);
            counters.forEach(({ el, target }) => {
              el.textContent = String(Math.round(target * eased));
            });
            if (cdEl) {
              const ct = Math.min(1, (now - start) / 2000);
              const ce = ct * ct * (3 - 2 * ct); // smoothstep: readable years, soft landing
              cdEl.textContent = String(
                Math.round(cdFrom - (cdFrom - cdTarget) * ce)
              );
            }
            if (t < 1 || now - start < 2000) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        },
        { threshold: 0.35 }
      );
      statIo.observe(statRow);
    }


    // Lazy Ask AI chat: load when the section nears the viewport.
    const askPlaceholder =
      document.querySelector<HTMLElement>('[aria-busy="true"]');
    if (askPlaceholder) {
      const loadAsk = () => {
        const s = document.createElement("script");
        s.src = "/ask-ai.js";
        s.defer = true;
        document.body.appendChild(s);
      };
      if (!("IntersectionObserver" in window)) {
        loadAsk();
      } else {
        const io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              io.disconnect();
              loadAsk();
            }
          },
          { rootMargin: "800px 0px" }
        );
        io.observe(askPlaceholder);
      }
    }
}

function initInteractions() {
  const timers: number[] = [];

  const w = window as unknown as { __revealFailsafe?: number };
  if (w.__revealFailsafe) {
    window.clearTimeout(w.__revealFailsafe);
    w.__revealFailsafe = undefined;
  }
  const revealEls = document.querySelectorAll(".reveal:not(.is-revealed)");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-revealed"));
  } else {
    // No getBoundingClientRect loop (forced full-page reflow).
    // Elements already in view at the first IO delivery reveal
    // instantly (no fade), later scroll-ins fade as before.
    let firstDelivery = true;
    const revealIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            if (firstDelivery) entry.target.classList.add("instant");
            revealIo.unobserve(entry.target);
          }
        }
        firstDelivery = false;
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealIo.observe(el));
  }

  const island = document.querySelector<HTMLElement>("[data-island]");
  if (island && !reduced) {
    timers.push(
      window.setTimeout(() => {
        island.classList.add("expanded");
        island.classList.remove("available-dot");
        island.dataset.island = "expanded";
      }, 700)
    );
    timers.push(
      window.setTimeout(() => {
        island.classList.remove("expanded");
        island.classList.add("available-dot");
        island.dataset.island = "dot";
      }, 4200)
    );
  }

  // Contribution grids: init immediately when near the viewport
  // (hero grid is in view at load -> first frame right away,
  // animation ramps in smoothly; contact grid costs nothing
  // until scrolled near).
  document.querySelectorAll<HTMLElement>("[data-grid]").forEach((el) => {
    if (!("IntersectionObserver" in window)) {
      initContributionGrid(el);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          initContributionGrid(el);
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
  });

  // Counters and the Ask-AI observer are below-fold/decorative:
  // init on idle so they add nothing to load-time blocking.
  idle(initDeferred);


  let fullStackLoaded = false;
  document.addEventListener("click", async (event) => {
    const target = event.target as HTMLElement;

    const toggleBtn = target.closest<HTMLElement>("[data-toggle]");
    if (toggleBtn) {
      const panel = document.getElementById(toggleBtn.dataset.toggle || "");
      if (!panel) return;
      const open = panel.classList.toggle("open");
      panel.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      const label = toggleBtn.querySelector("[data-toggle-label]");
      if (label)
        label.textContent = open
          ? "See less"
          : toggleBtn.dataset.moreLabel || "See more";
      toggleBtn
        .querySelector("[data-chevron]")
        ?.classList.toggle("rotate-180", open);
      return;
    }

    const accBtn = target.closest<HTMLElement>("[data-accordion-button]");
    if (accBtn) {
      const item = accBtn.closest<HTMLElement>("[data-accordion-item]");
      const group = accBtn.closest<HTMLElement>("[data-accordion-group]");
      if (!item || !group) return;
      const willOpen = item.dataset.open !== "true";
      group
        .querySelectorAll<HTMLElement>("[data-accordion-item]")
        .forEach((other) => {
          const isThis = other === item;
          const open = isThis && willOpen;
          other.dataset.open = open ? "true" : "false";
          const btn = other.querySelector("[data-accordion-button]");
          btn?.setAttribute("aria-expanded", String(open));
          const panelId = btn?.getAttribute("aria-controls");
          const panel = panelId ? document.getElementById(panelId) : null;
          panel?.classList.toggle("open", open);
          panel?.setAttribute("aria-hidden", String(!open));
        });
      return;
    }

    const techBtn = target.closest<HTMLElement>("[data-tech-toggle]");
    if (techBtn) {
      const wrapper = document.getElementById("tech-stack");
      const panel = document.getElementById("tech-stack-full");
      const slot = panel?.querySelector<HTMLElement>("[data-full-stack-slot]");
      if (!wrapper || !panel || !slot) return;
      const expanded = wrapper.dataset.expanded === "true";
      const label = techBtn.querySelector("[data-toggle-label]");
      const chevron = techBtn.querySelector("[data-chevron]");
      if (!expanded) {
        if (!fullStackLoaded) {
          await new Promise<void>((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "/full-stack.js";
            s.onload = () => resolve();
            s.onerror = () => reject(new Error("full-stack load failed"));
            document.body.appendChild(s);
          });
          const render = (
            window as unknown as { __renderFullStack?: () => string }
          ).__renderFullStack;
          if (render) slot.innerHTML = render();
          fullStackLoaded = true;
        }
        wrapper.dataset.expanded = "true";
        techBtn.setAttribute("aria-expanded", "true");
        if (label) label.textContent = "See less";
        chevron?.classList.add("rotate-180");
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            panel.classList.add("open");
            panel.setAttribute("aria-hidden", "false");
          })
        );
      } else {
        panel.classList.remove("open");
        panel.setAttribute("aria-hidden", "true");
        techBtn.setAttribute("aria-expanded", "false");
        if (label)
          label.textContent = techBtn.dataset.moreLabel || "See full stack";
        chevron?.classList.remove("rotate-180");
        timers.push(
          window.setTimeout(() => {
            wrapper.dataset.expanded = "false";
          }, 460)
        );
      }
    }
  });
}

// "Working since" starts at the visitor's current year (device
// date) from first paint; initDeferred animates it down to 2020.
if (!reduced) {
  const cd = document.querySelector<HTMLElement>("[data-countdown]");
  if (cd) cd.textContent = String(new Date().getFullYear());
}

// Footer copyright year from the visitor's device date.
document
  .querySelectorAll<HTMLElement>("[data-year]")
  .forEach((el) => (el.textContent = String(new Date().getFullYear())));

initHeroCta(initNavbar());
initInteractions();
