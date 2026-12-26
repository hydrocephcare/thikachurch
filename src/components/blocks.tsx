// Shared page sections. Pages are assembled from these so the site stays consistent.
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { priceTiers, WHATSAPP_URL, type PortfolioProject } from "@/lib/constants";
import type { MenuItem } from "@/lib/serviceMenu";
import type { BlogPost } from "@/lib/blogData";
import type { Crumb } from "@/lib/schema";

export function Actions({ quote = "Get a quote", className = "" }: { quote?: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <Link to="/order" className="btn-main">{quote}</Link>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-line"><WhatsAppIcon />Chat on WhatsApp</a>
    </div>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex flex-wrap gap-x-2">
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="flex gap-x-2">
            {index < crumbs.length - 1 ? <><Link to={crumb.path} className="hover:text-foreground hover:underline">{crumb.label}</Link><span aria-hidden="true">/</span></> : <span aria-current="page">{crumb.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ crumbs, title, intro, children, aside }: { crumbs?: Crumb[]; title: string; intro: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="border-b border-border bg-muted">
      <div className={`wrap py-10 md:py-16 ${aside ? "grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14" : ""}`}>
        <div>
          {crumbs && <Breadcrumbs crumbs={crumbs} />}
          <h1 className="h1 max-w-4xl">{title}</h1>
          <div className="lede mt-5 max-w-2xl">{intro}</div>
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function SectionHead({ title, intro, link }: { title: string; intro?: string; link?: { to: string; label: string } }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="max-w-2xl"><h2 className="h2">{title}</h2>{intro && <p className="mt-3 text-lg text-muted-foreground">{intro}</p>}</div>
      {link && <Link to={link.to} className="link shrink-0">{link.label}</Link>}
    </div>
  );
}

export function Checks({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${columns ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => <li key={item} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />{item}</li>)}
    </ul>
  );
}

export function BrowserFrame({ project, eager = false, className = "" }: { project: PortfolioProject; eager?: boolean; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-lg border border-foreground/15 bg-card ${className}`}>
      <div className="flex h-8 items-center gap-1.5 border-b border-border px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-foreground/20" /><span className="h-2 w-2 rounded-full bg-foreground/20" /><span className="h-2 w-2 rounded-full bg-foreground/20" />
        <span className="ml-3 truncate text-xs text-muted-foreground">{project.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</span>
      </div>
      <img src={project.image!} alt={`${project.title} homepage`} width={1280} height={800} loading={eager ? "eager" : "lazy"} decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
    </figure>
  );
}

export function ProjectCard({ project, heading: Heading = "h3" }: { project: PortfolioProject; heading?: "h2" | "h3" }) {
  return (
    <article>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="group block">
        <BrowserFrame project={project} className="transition-colors group-hover:border-primary" />
        <Heading className="mt-4 flex items-center gap-2 text-xl font-bold group-hover:underline">{project.title}<ExternalLink className="h-4 w-4 text-muted-foreground" aria-hidden="true" /></Heading>
      </a>
      <p className="mt-1 text-sm font-medium text-primary">{project.category}</p>
      <p className="mt-2 text-muted-foreground">{project.description}</p>
    </article>
  );
}

export function ServiceRows({ items }: { items: MenuItem[] }) {
  return (
    <ul className="border-t border-border">
      {items.map((item) => (
        <li key={item.path} className="border-b border-border">
          <Link to={item.path} className="group grid items-center gap-x-8 gap-y-1 py-5 md:grid-cols-[17rem_1fr_9.5rem_1.25rem]">
            <span className="font-display text-xl font-bold group-hover:text-primary group-hover:underline">{item.label}</span>
            <span className="text-muted-foreground">{item.summary}</span>
            <span className="text-sm font-semibold md:text-right">{item.price}</span>
            <ArrowRight className="hidden h-5 w-5 transition-transform group-hover:translate-x-1 md:block" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PriceTable() {
  return (
    <div className="grid overflow-hidden rounded-lg border border-border bg-card lg:grid-cols-3">
      {priceTiers.map((tier) => (
        <div key={tier.name} className="flex flex-col border-b border-border p-7 last:border-0 lg:border-b-0 lg:border-r">
          <h3 className="text-lg font-bold">{tier.name}</h3>
          <p className="mt-3 font-display text-4xl font-extrabold tracking-tight">{tier.from && <span className="mr-2 text-base font-semibold tracking-normal text-muted-foreground">from</span>}{tier.price}</p>
          <p className="mb-6 mt-3 text-muted-foreground">{tier.summary}</p>
          <Checks items={tier.features} />
          <Link to={tier.path} className="link mt-7 self-start lg:mt-auto lg:pt-7">What you get</Link>
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  // Native <details> keeps every answer in the HTML even while closed.
  return (
    <div className="border-t border-border">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-border">
          <summary className="flex items-start justify-between gap-6 py-5 text-lg font-semibold hover:text-primary">{item.q}<Plus className="mt-1 h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" /></summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ title = "Common questions", items }: { title?: string; items: { q: string; a: string }[] }) {
  return (
    <section className="band"><div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1.4fr]"><h2 className="h2">{title}</h2><FaqList items={items} /></div></section>
  );
}

export function GuideList({ posts, heading: Heading = "h3" }: { posts: BlogPost[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="border-t-2 border-foreground pt-4">
          <Heading className="text-lg font-bold leading-snug"><Link to={`/blog/${post.slug}`} className="hover:text-primary hover:underline">{post.title}</Link></Heading>
          <p className="mt-2 line-clamp-3 text-muted-foreground">{post.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title = "Tell us what you need. We will tell you what it costs.", text = "Send a few details and we reply with a clear scope and price before any work starts." }: { title?: string; text?: string }) {
  return (
    <section className="bg-[hsl(163_79%_14%)] text-white">
      <div className="wrap grid items-center gap-8 py-16 md:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div><h2 className="h2">{title}</h2><p className="mt-4 max-w-xl text-lg text-white/80">{text}</p></div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link to="/order" className="btn bg-highlight text-[hsl(165_32%_10%)] hover:brightness-105">Get a quote</Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn border border-white/40 hover:bg-white/10"><WhatsAppIcon />WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
