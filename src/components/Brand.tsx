import { Link } from "react-router-dom";

export default function Brand() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="KenyaAdverts home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-primary" />
        <path d="M9 7h4.6v7.1L19.8 7h5.6l-7.5 8.4L25.8 25H20l-6.4-8.3V25H9z" className="fill-primary-foreground" />
        <circle cx="25" cy="7.5" r="2.6" className="fill-highlight" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">KenyaAdverts</span>
    </Link>
  );
}
