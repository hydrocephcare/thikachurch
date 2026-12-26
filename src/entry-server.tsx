import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "@/App";
import { loadArticles } from "@/lib/articles";
import { publicRoutes } from "@/lib/routes";
import { SITE } from "@/lib/site";

export { publicRoutes, SITE };

export async function render(path: string, basename?: string) {
  await loadArticles();
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter basename={basename} location={`${basename ?? ""}${path}`}>
        <AppShell />
      </StaticRouter>
    </HelmetProvider>
  );
  const helmet = context.helmet!;
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map((part) => part.toString()).filter(Boolean).join("\n    ");
  return { html, head };
}
