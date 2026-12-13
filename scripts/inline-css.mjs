// Inline each page's stylesheet(s) into its HTML after `next build`
// so first paint needs no extra CSS request (GitHub Pages static).
// Run automatically via the build script.
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join } from "path";

const OUT = join(process.cwd(), "out");

function htmlFiles(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files.push(...htmlFiles(p));
    else if (name.endsWith(".html")) files.push(p);
  }
  return files;
}

let inlined = 0;
for (const file of htmlFiles(OUT)) {
  let html = readFileSync(file, "utf8");
  const links = [
    ...html.matchAll(
      /<link rel="stylesheet" href="(\/_next\/static\/chunks\/[^"]+\.css)"[^>]*>/g
    ),
  ];
  for (const [tag, href] of links) {
    const cssPath = join(OUT, href);
    let css;
    try {
      css = readFileSync(cssPath, "utf8");
    } catch {
      continue;
    }
    // Fix relative asset URLs (fonts/media) for inlined context.
    css = css.replaceAll("url(../media/", "url(/_next/static/media/");
    html = html.replace(tag, `<style>${css}</style>`);
    inlined++;
  }
  // Drop now-pointless CSS preloads.
  html = html.replace(
    /<link rel="preload" href="\/_next\/static\/chunks\/[^"]+\.css" as="style"[^>]*>/g,
    ""
  );
  writeFileSync(file, html);
}
console.log(`inline-css: inlined ${inlined} stylesheet(s)`);
