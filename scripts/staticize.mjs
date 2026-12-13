// Staticize the Next.js export: strip the React/Next runtime
// (hydration was the mobile-TBT blocker) and ship vanilla-JS
// islands instead (src/static/*.ts, bundled with esbuild).
// Look/behavior identical; HTML/CSS/content untouched.
// Run after `next build` + inline-css (see package.json build).
import { build } from "esbuild";
import postcss from "postcss";
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  statSync,
  rmSync,
  existsSync,
} from "fs";
import { join } from "path";

const ROOT = process.cwd();
const OUT = join(ROOT, "out");

// 1. Bundle vanilla islands.
await build({
  entryPoints: {
    app: join(ROOT, "src/static/app.ts"),
    "ask-ai": join(ROOT, "src/static/ask-ai.ts"),
    "full-stack": join(ROOT, "src/static/full-stack.ts"),
  },
  outdir: OUT,
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  alias: { "@": join(ROOT, "src") },
  logLevel: "warning",
});

// 2. Strip Next runtime from every exported page.
function htmlFiles(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files.push(...htmlFiles(p));
    else if (name.endsWith(".html")) files.push(p);
  }
  return files;
}

// Purge CSS rules whose classes appear nowhere (pages, JS islands,
// or source — dynamic class toggles live in source strings).
function usedTokens() {
  const used = new Set();
  const collect = (file) => {
    const text = readFileSync(file, "utf8");
    for (const m of text.matchAll(/[A-Za-z0-9_\-:\/.\[\]%()#,]+/g))
      used.add(m[0]);
  };
  const walk = (dir, exts) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p, exts);
      else if (exts.some((e) => name.endsWith(e))) collect(p);
    }
  };
  walk(OUT, [".html"]);
  walk(join(ROOT, "src"), [".ts", ".tsx", ".css"]);
  for (const f of ["app.js", "ask-ai.js", "full-stack.js"])
    collect(join(OUT, f));
  return used;
}

function selectorClasses(sel) {
  const out = [];
  let i = 0;
  while (i < sel.length) {
    if (sel[i] === ".") {
      let j = i + 1;
      let name = "";
      while (j < sel.length) {
        const c = sel[j];
        if (c === "\\") {
          name += sel[j + 1];
          j += 2;
          continue;
        }
        if (/[A-Za-z0-9_-]/.test(c)) {
          name += c;
          j++;
          continue;
        }
        break;
      }
      if (name) out.push(name);
      i = j;
    } else i++;
  }
  return out;
}

const USED = usedTokens();
function purgeCss(css) {
  const root = postcss.parse(css);
  root.walkRules((rule) => {
    if (
      rule.parent?.type === "atrule" &&
      /keyframes/.test(rule.parent.name)
    )
      return;
    const sels = rule.selectors.filter((sel) => {
      const cls = selectorClasses(sel);
      return cls.length === 0 || cls.every((c) => USED.has(c));
    });
    if (sels.length === 0) rule.remove();
    else rule.selectors = sels;
  });
  return root.toString();
}

let pages = 0;
for (const file of htmlFiles(OUT)) {
  let html = readFileSync(file, "utf8");
  const before = html.length;
  // External Next chunk scripts + script preloads.
  html = html.replace(
    /<script[^>]*\bsrc="\/_next\/[^"]*"[^>]*><\/script>/g,
    ""
  );
  html = html.replace(
    /<link[^>]*\brel="preload"[^>]*\bas="script"[^>]*>/g,
    ""
  );
  // RSC flight payload inline scripts (self.__next_f ...).
  html = html.replace(
    /<script>(?:(?!<\/script>)[\s\S])*?__next_f(?:(?!<\/script>)[\s\S])*?<\/script>/g,
    ""
  );
  // Purge unused rules from the inlined stylesheet.
  html = html.replace(
    /<style>([\s\S]*?)<\/style>/,
    (_, css) => `<style>${purgeCss(css)}</style>`
  );
  // Vanilla runtime inlined at end of body: one less request on
  // slow networks, executes after parse (same timing as defer).
  if (!html.includes("data-static-runtime")) {
    const appJs = readFileSync(join(OUT, "app.js"), "utf8").replaceAll(
      "</script",
      "<\\/script"
    );
    html = html.replace(
      "</body>",
      `<script data-static-runtime>${appJs}</script></body>`
    );
  }
  writeFileSync(file, html);
  pages++;
  console.log(
    `staticize: ${file.replace(OUT, "out")} ${before} -> ${html.length} bytes`
  );
}

// 3. Drop now-unreferenced Next JS chunks (keep _next/static/media).
const chunks = join(OUT, "_next/static/chunks");
if (existsSync(chunks)) {
  for (const name of readdirSync(chunks)) {
    if (name.endsWith(".js") || name.endsWith(".css")) {
      rmSync(join(chunks, name));
    }
  }
}
console.log(`staticize: ${pages} page(s) done`);
