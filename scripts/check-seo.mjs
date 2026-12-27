// Fails the build if any page would confuse Google: missing or repeated tags,
// a wrong canonical, broken internal links, or invalid structured data.
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const SITE = "https://www.kenyaadverts.co.ke";
const base = process.env.GITHUB_ACTIONS === "true" ? "/thikachurch" : "";
const errors = [];
const warnings = [];
const sitemap = await readFile(resolve("dist/sitemap.xml"), "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replace(SITE, ""));
const known = new Set([...paths, "/admin"]);
const redirects = (await readFile(resolve("dist/_redirects"), "utf8")).split(/\r?\n/).filter((line) => line.startsWith("/")).map((line) => { const [source, destination] = line.split(/\s+/); return { source, destination }; });
const seen = { title: new Map(), description: new Map() };
const decode = (text) => text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const linkedTo = new Set();

for (const path of [...paths, "/404"]) {
  const html = await readFile(resolve("dist", path === "/" ? "index.html" : `${path.slice(1)}.html`), "utf8");
  const fail = (message) => errors.push(`${path}: ${message}`);
  const all = (pattern) => [...html.matchAll(pattern)].map((match) => decode(match[1]));
  const titles = all(/<title[^>]*>([^<]*)<\/title>/g);
  const descriptions = all(/<meta[^>]*name="description"[^>]*content="([^"]*)"/g);
  const canonicals = all(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/g);
  const robots = all(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/g);
  const h1s = all(/<h1[^>]*>([\s\S]*?)<\/h1>/g);

  if (titles.length !== 1 || !titles[0]) fail(`${titles.length} titles`);
  if (descriptions.length !== 1 || !descriptions[0]) fail(`${descriptions.length} descriptions`);
  if (h1s.length !== 1) fail(`${h1s.length} h1 headings`);
  if (!base && robots.length !== 1) fail(`${robots.length} robots tags`);
  if (path === "/404") {
    if (!robots[0]?.includes("noindex") || canonicals.length) fail("404 page must be noindex without a canonical");
  } else {
    if (canonicals.length !== 1 || canonicals[0] !== `${SITE}${path}`) fail(`canonical is ${canonicals.join(", ") || "missing"}`);
    if (!base && robots[0]?.includes("noindex")) fail("in the sitemap but noindex");
    for (const [kind, value] of [["title", titles[0]], ["description", descriptions[0]]]) {
      if (seen[kind].has(value)) fail(`same ${kind} as ${seen[kind].get(value)}`);
      seen[kind].set(value, path);
    }
    if (titles[0]?.length > 65) warnings.push(`${path}: title is ${titles[0].length} characters`);
    if (descriptions[0]?.length > 170) warnings.push(`${path}: description is ${descriptions[0].length} characters`);
  }
  for (const block of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block[1]); } catch { fail("invalid structured data"); }
  }
  for (const match of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    const href = match[1].slice(base.length) || "/";
    if (known.has(href)) { if (href !== path) linkedTo.add(href); }
    else fail(`broken internal link ${href}`);
  }
  for (const match of html.matchAll(/<img (?![^>]*\balt=)[^>]*>/g)) fail(`image without alt: ${match[0].slice(0, 80)}`);
}

for (const path of paths) if (path !== "/" && !linkedTo.has(path)) errors.push(`${path}: no other page links here`);
for (const { source, destination } of redirects) {
  if (known.has(source)) errors.push(`redirect ${source} hides a real page`);
  if (!known.has(destination)) errors.push(`redirect ${source} goes to missing page ${destination}`);
}
for (const file of ["og-image.jpg", "favicon.ico", "apple-touch-icon.png", "icon-512.png", "robots.txt"]) if (!existsSync(resolve("dist", file))) errors.push(`missing ${file}`);

for (const warning of warnings) console.warn(`warning  ${warning}`);
if (errors.length) { console.error(`SEO check failed:\n${[...new Set(errors)].join("\n")}`); process.exit(1); }
console.log(`SEO check passed: ${paths.length} pages, ${warnings.length} warnings.`);
