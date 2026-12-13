/**
 * Canvas logic for the contribution dot grid. Cells are rounded
 * squares in five NPC-green intensity levels; a diagonal wave
 * travels across (crest cells jump shade+opacity, trough dim,
 * occasional "commit" cells flash). ~30fps, pauses off-screen,
 * static under reduced-motion. First frame draws immediately
 * (static base pattern), wave/sparkle ramp in over ~1s with
 * continuous phase — visible from load, no late pop or jolt.
 */
const LIGHT_LEVELS = ["#e6f0ea", "#b7ddc8", "#6fbf97", "#29835f", "#1d5c43"];
const DARK_LEVELS = ["#14231b", "#1d5c43", "#29835f", "#35b57f", "#43c98a"];

function hash(n: number) {
  const x = Math.sin(n) * 43758.5453123;
  return x - Math.floor(x);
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
  const pitch = cellSize + gap;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let cols = 0;
  let rows = 0;
  let levels = new Uint8Array(0);
  let phases = new Float32Array(0);
  let base = new Float32Array(0);
  let wavePhase = new Float32Array(0);
  let sparklePhase = new Float32Array(0);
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
    phases = new Float32Array(cols * rows);
    base = new Float32Array(cols * rows);
    wavePhase = new Float32Array(cols * rows);
    sparklePhase = new Float32Array(cols * rows);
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
        phases[i] = hash(col * 57.3 + row * 191.9 + seed * 13.1) * Math.PI * 2;
        base[i] = (levels[i] / 4) * 0.5;
        wavePhase[i] = -(col * 0.35 + row * 0.6) + phases[i] * 0.3;
        sparklePhase[i] =
          hash(col * 91.7 + row * 47.3 + seed * 29.1) > 0.92
            ? phases[i] * 3.1
            : -1;
      }
    }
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
    const waveT = time * 0.001366;
    const sparkleT = time * 0.001826;
    for (let col = 0; col < cols; col++) {
      const x = col * pitch;
      for (let row = 0; row < rows; row++) {
        const i = col * rows + row;
        let intensity: number;
        if (reducedMotion) {
          intensity = Math.min(1, base[i] + Math.pow(0.55, 1.6) * 0.42);
        } else {
          const waveRaw = 0.5 + 0.5 * Math.sin(waveT + wavePhase[i]);
          const wave = Math.pow(waveRaw, 1.6);
          const sp = sparklePhase[i];
          const sparkle =
            sp >= 0
              ? Math.pow(Math.max(0, Math.sin(sparkleT + sp)), 10)
              : 0;
          intensity = Math.min(
            1,
            base[i] + (wave * 0.42 + sparkle * 0.45) * easedRamp
          );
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
  // base pattern visible immediately, wave ramps in over ~1s,
  // loop runs from the start — no late pop, no sudden jolt.
  const firstDraw = (time: number) => {
    build();
    started = true;
    startTime = time;
    lastDraw = time;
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
