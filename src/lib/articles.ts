// The article bodies are large, so they are loaded only on article pages.
// main.tsx and entry-server.tsx load them before the first render, which keeps
// the prerendered HTML and the hydrated page identical.
export interface ArticleBody {
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  conclusion: string;
}

let loaded: Record<string, ArticleBody> | null = null;

export async function loadArticles() {
  loaded ??= (await import("@/lib/blogContent")).articles;
  return loaded;
}

export const getLoadedArticles = () => loaded;
