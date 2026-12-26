import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { BrowserFrame } from "@/components/blocks";
import type { PortfolioProject } from "@/lib/constants";

const SECONDS = 5;

/** Homepage pictures that move through real projects. The first pair is in the prerendered page; the rest load afterwards. */
export default function Showcase({ projects }: { projects: PortfolioProject[] }) {
  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const timer = window.setTimeout(() => setReady(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready || !playing || held) return;
    const timer = window.setInterval(() => { if (!document.hidden) setCurrent((index) => (index + 1) % projects.length); }, SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [ready, playing, held, projects.length]);

  const next = (current + 1) % projects.length;
  const layer = (front: boolean) => projects.map((project, index) => {
    const active = index === (front ? next : current);
    if (!ready && !active) return null;
    return (
      <a key={project.id} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} aria-hidden={!active} tabIndex={active ? undefined : -1} className={`block transition-opacity duration-700 ${active ? "relative opacity-100" : "pointer-events-none absolute inset-0 opacity-0"}`}>
        <BrowserFrame project={project} eager className="shadow-xl" />
      </a>
    );
  });

  return (
    <div className="lg:-mr-24" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="relative pb-14 sm:pb-20">
        <div className="relative ml-[12%]">{layer(false)}</div>
        <div className="absolute bottom-0 left-0 w-[58%]">{layer(true)}</div>
      </div>
      <div className="mt-4 flex items-center gap-1">
        <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause the pictures" : "Play the pictures"} className="grid h-11 w-11 shrink-0 place-items-center rounded-md hover:bg-background">
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
        {projects.map((project, index) => (
          <button key={project.id} type="button" onClick={() => { setReady(true); setPlaying(false); setCurrent(index); }} aria-label={`Show ${project.title}`} aria-current={index === current} className="group grid h-11 w-8 place-items-center">
            <span className={`h-1.5 w-full rounded-full ${index === current ? "bg-primary" : "bg-foreground/20 group-hover:bg-foreground/40"}`} />
          </button>
        ))}
        <p className="ml-3 truncate text-sm text-muted-foreground">{projects[current].title}</p>
      </div>
    </div>
  );
}
