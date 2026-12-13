/**
 * Canvas logic for the contribution dot grid — two styles:
 * "pond" (hero, Pond Drizzle): a raindrop lands on a random cell,
 * brightens, then a soft ripple ring expands outward and fades,
 * like drizzle on pond water. Sparse (2–4 drops/sec).
 * "rain" (contact, Slow Rain Drops): single cells light up like
 * raindrops and fade slowly — no ripple rings, calmer still.
 * Cells are rounded squares in five NPC-green intensity levels on
 * a calm static base pattern. ~20fps, pauses off-screen, static
 * under reduced-motion. First frame draws immediately (static
 * base pattern), drops ramp in over ~1s — visible from load,
 * no late pop or jolt.
 */
const LIGHT_LEVELS = ["#e6f0ea", "#b7ddc8", "#6fbf97", "#29835f", "#1d5c43"];
const DARK_LEVELS = ["#14231b", "#1d5c43", "#29835f", "#35b57f", "#43c98a"];

function hash(n: number) {
  const x = Math.sin(n) * 43758.5453123;
  return x - Math.floor(x);
}

interface Drop {
  col: number;
  row: number;
  start: number;
  duration: number;
  maxRadius: number;
}

export function initContributionGrid(container: HTMLElement) {
  const canvas = container.querySelector("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const cellSize = Number(container.dataset.cellSize || 5);
  const gap = Number(container.dataset.gap || 4);
  const maxOpacity = Number(container.dataset.maxOpacity || 0.55);
  const seed = Number(container.dataset.seed || 0);
  const fadeStart = Number(container.dataset.fadeStart || 0.42);
  const fadeEnd = Number(container.dataset.fadeEnd || 0.96);
  const rain = container.dataset.gridStyle === "rain";
  const pitch = cellSize + gap;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let cols = 0;
  let rows = 0;
  let levels = new Uint8Array(0);
  let base = new Float32Array(0);
  let boost = new Float32Array(0);
  const buckets: number[][] = Array.from({ length: 55 }, () => []);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let inView = true; // IO corrects this right after init
  let lastDraw = 0;
  let started = false;
  let animating = false;
  let startTime = 0;
  // Pond Drizzle state: active drops + next spawn time.
  let drops: Drop[] = [];
  let nextDropAt = 0;
  let dropCounter = 0;

  const build = () => {
    width = container.clientWidth;
    height = container.clientHeight;
    if (!width || !height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    cols = Math.ceil(width / pitch);
    rows = Math.ceil(height / pitch);
    levels = new Uint8Array(cols * rows);
    base = new Float32Array(cols * rows);
    boost = new Float32Array(cols * rows);
    for (let col = 0; col < cols; col++) {
      for (let row = 0; row < rows; row++) {
        const i = col * rows + row;
        const cluster =
          0.5 +
          0.28 * Math.sin(col * 0.32 + seed * 1.7) +
          0.22 * Math.sin(row * 0.9 + col * 0.11 + seed);
        const score =
          hash(col * 127.1 + row * 311.7 + seed * 74.7) * 0.68 + cluster * 0.42;
        levels[i] =
          score < 0.36 ? 0 : score < 0.6 ? 1 : score < 0.78 ? 2 : score < 0.92 ? 3 : 4;
        base[i] = (levels[i] / 4) * 0.5;
      }
    }
  };

  const spawnDrop = (time: number) => {
    dropCounter++;
    // Deterministic-ish pseudo-random placement per drop, biased
    // toward the unfaded upper area so ripples stay readable.
    const r1 = hash(dropCounter * 127.1 + seed * 311.7 + time * 0.001);
    const r2 = hash(dropCounter * 269.5 + seed * 183.3 + time * 0.0017);
    const r3 = hash(dropCounter * 113.5 + seed * 271.9);
    drops.push({
      col: Math.floor(r1 * cols),
      // rain drops bias further into the unfaded upper area so
      // single-cell drops stay visible above the feathered fade.
      row: Math.floor(Math.pow(r2, rain ? 2.0 : 1.4) * rows),
      start: time,
      // pond: 1.7–2.4s ripple life; rain: 2.6–3.6s slow fade.
      duration: rain ? 2600 + r3 * 1000 : 1700 + r3 * 700,
      maxRadius: 4.5 + r3 * 2, // pond only: expands ~4.5–6.5 cells
    });
    // pond: next drop in 250–500ms → 2–4 drops/sec.
    // rain: next drop in 300–600ms → ~1.7–3.3 drops/sec, calmer
    // than pond but single drops still clearly noticeable.
    nextDropAt =
      time +
      (rain
        ? 300 + hash(dropCounter * 71.7 + seed) * 300
        : 250 + hash(dropCounter * 71.7 + seed) * 250);
  };

  const draw = (time: number) => {
    if (!cols || !rows) return;
    const palette = document.documentElement.classList.contains("dark")
      ? DARK_LEVELS
      : LIGHT_LEVELS;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    // Bucket cells by (shade, quantized alpha): a few dozen path
    // fills per frame instead of ~900 individual fills. Buckets
    // are reused across frames (no per-frame allocation).
    for (const b of buckets) b.length = 0;
    const ramp = reducedMotion
      ? 1
      : Math.min(1, Math.max(0, (time - startTime) / 1000));
    const easedRamp = ramp * ramp * (3 - 2 * ramp);

    if (!reducedMotion && animating) {
      if (nextDropAt && time >= nextDropAt) spawnDrop(time);
      drops = drops.filter((d) => time - d.start < d.duration);
    }
    // Ripple boost precomputed only inside each drop's bounding
    // box — the full-grid loop stays a cheap table lookup.
    boost.fill(0);
    if (!reducedMotion && rain) {
      // Slow Rain Drops: only the drop's own cell lights up —
      // quick gentle rise, then a long slow fade. No rings.
      for (const d of drops) {
        const age = (time - d.start) / d.duration; // 0..1
        if (age < 0 || age >= 1) continue;
        const envelope =
          age < 0.14
            ? age / 0.14 // rise
            : Math.pow(1 - (age - 0.14) / 0.86, 1.6); // slow fade
        boost[d.col * rows + d.row] += envelope * 0.95 * easedRamp;
      }
    } else if (!reducedMotion) {
      for (const d of drops) {
        const age = (time - d.start) / d.duration; // 0..1
        if (age < 0 || age >= 1) continue;
        const radius = age * d.maxRadius;
        const fade = Math.sin(Math.min(1, age * 1.15) * Math.PI);
        const reach = Math.ceil(radius + 2);
        const c0 = Math.max(0, d.col - reach);
        const c1 = Math.min(cols - 1, d.col + reach);
        const r0 = Math.max(0, d.row - reach);
        const r1 = Math.min(rows - 1, d.row + reach);
        for (let col = c0; col <= c1; col++) {
          for (let row = r0; row <= r1; row++) {
            const dc = col - d.col;
            const dr = row - d.row;
            const dist = Math.sqrt(dc * dc + dr * dr);
            const ring =
              Math.exp(-Math.pow(dist - radius, 2) / 1.1) * 0.75;
            const centre =
              dist < 1.5
                ? Math.exp(-dist * dist * 1.4) *
                  Math.max(0, 1 - age * 2.2) *
                  0.9
                : 0;
            boost[col * rows + row] += (ring + centre) * fade * easedRamp;
          }
        }
      }
    }

    for (let col = 0; col < cols; col++) {
      const x = col * pitch;
      for (let row = 0; row < rows; row++) {
        const i = col * rows + row;
        let intensity: number;
        if (reducedMotion) {
          intensity = Math.min(1, base[i] + Math.pow(0.55, 1.6) * 0.42);
        } else {
          intensity = Math.min(1, base[i] + 0.1 + boost[i]);
        }
        const shade = Math.round(intensity * 4);
        // Feathered fade baked into alpha (was a CSS mask).
        const rowT = height ? (row * pitch) / height : 0;
        const fade =
          rowT <= fadeStart
            ? 1
            : rowT >= fadeEnd
              ? 0
              : 1 - (rowT - fadeStart) / (fadeEnd - fadeStart);
        if (fade <= 0) continue;
        const alphaQ = Math.round(
          Math.min(1, 0.38 + intensity * 0.62) * fade * 10
        );
        buckets[shade * 11 + alphaQ].push(x, row * pitch);
      }
    }
    for (let key = 0; key < buckets.length; key++) {
      const coords = buckets[key];
      if (!coords.length) continue;
      const shade = Math.floor(key / 11);
      const alpha = (key % 11) / 10;
      ctx.globalAlpha = alpha * maxOpacity;
      ctx.fillStyle = palette[shade];
      ctx.beginPath();
      for (let j = 0; j < coords.length; j += 2) {
        ctx.rect(coords[j], coords[j + 1], cellSize, cellSize);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const loop = (time: number) => {
    if (!inView || !animating) return;
    if (time - lastDraw >= 50) {
      lastDraw = time;
      draw(time);
    }
    raf = requestAnimationFrame(loop);
  };

  const startLoop = () => {
    if (reducedMotion || !inView || animating) return;
    animating = true;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  };

  // First frame ASAP (next animation frame, before paint): static
  // base pattern visible immediately, first drops land within a
  // few hundred ms and ramp in over ~1s — no late pop, no jolt.
  const firstDraw = (time: number) => {
    build();
    started = true;
    startTime = time;
    lastDraw = time;
    nextDropAt = time + 350;
    draw(time);
    startLoop();
  };
  requestAnimationFrame(firstDraw);

  const resizeObserver = new ResizeObserver(() => {
    build();
    if (started) draw(performance.now());
  });
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (!started) return;
      if (inView) {
        // Resume drizzle fresh: clear stale drops so returning to
        // the section never shows a burst of old ripples.
        drops = [];
        nextDropAt = performance.now() + 300;
        if (animating) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(loop);
        } else {
          draw(performance.now());
        }
      } else {
        cancelAnimationFrame(raf);
      }
    },
    { threshold: 0 }
  );
  intersectionObserver.observe(canvas);

  const themeObserver = new MutationObserver(() => {
    if (started) draw(performance.now());
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
}
