"use client";

import { useEffect } from "react";
import { initContributionGrid } from "@/lib/contribution-grid";

/**
 * All small page interactions in one vanilla-JS client component:
 * scroll-reveal, Dynamic-Island status, stat count-up, accordions
 * (services/work), About expand, full-stack lazy expand, and the
 * contribution grids. Server-rendered markup + data attributes —
 * keeps React client boundaries (and hydration work) minimal.
 */
export default function Interactions() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timers: number[] = [];

    // --- Scroll reveal ---
    const w = window as unknown as { __revealFailsafe?: number };
    if (w.__revealFailsafe) {
      window.clearTimeout(w.__revealFailsafe);
      w.__revealFailsafe = undefined;
    }
    const revealEls = document.querySelectorAll(".reveal:not(.is-revealed)");
    // Above-fold reveal content: show instantly, no transition.
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("is-revealed", "instant");
      }
    });
    let revealIo: IntersectionObserver | null = null;
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    } else {
      revealIo = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealIo?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );
      revealEls.forEach((el) => revealIo?.observe(el));
    }

    // --- Dynamic-Island available status ---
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

    // --- Stat count-up (once, on view; final values are in HTML) ---
    const statRow = document.querySelector<HTMLElement>("[data-stat-row]");
    let statIo: IntersectionObserver | null = null;
    if (statRow && !reduced && "IntersectionObserver" in window) {
      const counters = Array.from(
        statRow.querySelectorAll<HTMLElement>("[data-count]:not([data-countdown])")
      ).map((el) => ({ el, target: Number(el.dataset.count || 0) }));
      counters.forEach(({ el }) => (el.textContent = "0"));
      // "Working since": count DOWN from current year (device date) to 2020.
      const cdEl = statRow.querySelector<HTMLElement>("[data-countdown]");
      const cdTarget = cdEl ? Number(cdEl.dataset.count || 2020) : 2020;
      const cdFrom = Math.max(cdTarget, new Date().getFullYear());
      if (cdEl) cdEl.textContent = String(cdFrom);
      statIo = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          statIo?.disconnect();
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

    // --- Contribution grids ---
    document
      .querySelectorAll<HTMLElement>("[data-grid]")
      .forEach((el) => initContributionGrid(el));

    // --- Toggles + accordions (event delegation) ---
    let fullStackLoaded = false;
    const onClick = async (event: MouseEvent) => {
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
            const panel = panelId
              ? document.getElementById(panelId)
              : null;
            panel?.classList.toggle("open", open);
            panel?.setAttribute("aria-hidden", String(!open));
          });
        return;
      }

      const techBtn = target.closest<HTMLElement>("[data-tech-toggle]");
      if (techBtn) {
        const wrapper = document.getElementById("tech-stack");
        const panel = document.getElementById("tech-stack-full");
        const slot = panel?.querySelector<HTMLElement>(
          "[data-full-stack-slot]"
        );
        if (!wrapper || !panel || !slot) return;
        const expanded = wrapper.dataset.expanded === "true";
        const label = techBtn.querySelector("[data-toggle-label]");
        const chevron = techBtn.querySelector("[data-chevron]");
        if (!expanded) {
          if (!fullStackLoaded) {
            const mod = await import("@/lib/full-stack-html");
            slot.innerHTML = mod.renderFullStack();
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
    };
    document.addEventListener("click", onClick);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      revealIo?.disconnect();
      statIo?.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
