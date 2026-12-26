import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Vercel keeps the normal root path. GitHub Pages uses a repository subpath
// only when the Pages preview workflow builds the project.
export default defineConfig(({ mode, isSsrBuild }) => ({
  base: process.env.GITHUB_ACTIONS === "true" ? "/thikachurch/" : "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Bundle everything into the prerender build so it runs the same code as the browser.
  ssr: { noExternal: true },
  build: {
    rollupOptions: {
      output: isSsrBuild ? {} : {
        // Rollup's automatic chunking doesn't reliably keep large libraries
        // only used by non-indexed pages (Admin*, the Google-sign-in-gated
        // BookAppointmentPage) out of the main bundle - it was observed
        // merging the ~330KB Firebase SDK into the main chunk even though
        // only those lazy-loaded pages import it. Pinning it explicitly
        // guarantees it stays isolated regardless of Rollup's heuristics.
        manualChunks: {
          firebase: ["firebase/app", "firebase/auth"],
        },
      },
    },
  },
}));
