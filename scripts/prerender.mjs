// Turns the built app into one real HTML file per public URL, plus a 404 page
// (served by Cloudflare Pages with a true 404 status), an empty shell for /admin, and
// the sitemap. Runs after both Vite builds; see "build" in package.json.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const { render, publicRoutes, SITE } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const template = await readFile(resolve(dist, "index.html"), "utf8");
const basename = process.env.GITHUB_ACTIONS === "true" ? "/thikachurch" : undefined;
// The GitHub Pages build is only a preview copy and must stay out of Google.
const previewTag = basename ? '<meta name="robots" content="noindex" />\n    ' : "";

async function write(file, head, html) {
  const target = resolve(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, template.replace("<!--app-head-->", () => previewTag + head).replace("<!--app-html-->", () => html), "utf8");
}

for (const { path } of publicRoutes) {
  const { html, head } = await render(path, basename);
  await write(path === "/" ? "index.html" : `${path.slice(1)}.html`, head, html);
}

const missing = await render("/404", basename);
await write("404.html", missing.head, missing.html);

const adminHead = '<title>Admin | KenyaAdverts</title>\n    <meta name="robots" content="noindex, nofollow" />';
await write("admin.html", adminHead, "");
await write("admin/appointments.html", adminHead, "");

const urls = publicRoutes.map(({ path, lastmod }) => `  <url><loc>${SITE}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`);
await writeFile(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, "utf8");

await rm(resolve("dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${publicRoutes.length} pages, 404, admin shell and sitemap.`);
