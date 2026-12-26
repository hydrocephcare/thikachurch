import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { loadArticles } from "@/lib/articles";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/dm-sans/wght.css";
import "./index.css";

const root = document.getElementById("root")!;

async function start() {
  // Article text must be ready before hydration or it would flash away.
  if (/\/blog\/[^/]+/.test(window.location.pathname)) await loadArticles();
  if (root.firstElementChild) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}

start();
