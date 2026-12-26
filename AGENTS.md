# Project: KenyaAdverts web agency site (brand file: constants.ts)

## Deployment & SEO
- The live site (www.kenyaadverts.co.ke) is served by Vercel from this repo, not by Lovable hosting. Server-level behavior (redirects, headers) lives in `vercel.json` and only takes effect on the next Vercel deploy.
- `npm run build` writes one finished HTML file per URL (`scripts/prerender.mjs`), plus `404.html` and `sitemap.xml`. Never add a catch-all rewrite: it would give every unknown URL the homepage again, which is what kept the site out of Google.
- The list of public pages is `src/lib/routes.ts`. Service pages come from `servicePages.ts`, towns from `cityPages.ts`, guides from `blogData.ts` and `blogContent.tsx`. Do not commit a sitemap; the build makes it.
- Titles, descriptions and canonicals come only from `src/components/Seo.tsx`. Do not put them in `index.html`.
- The build ends with `scripts/check-seo.mjs`, which fails on missing or repeated tags, broken internal links, orphan pages and bad redirects. Fix the cause rather than loosening the check.
- Unknown URLs return a real 404. Any removed or renamed public URL MUST get a `"permanent": true` redirect in `vercel.json` to its closest replacement. Never add broad patterns that could shadow live blog slugs.
- Pages render on the server first, so do not read `window`, `localStorage` or the current time during render.
