import { useState } from "react";
import Seo from "@/components/Seo";
import { Actions, CtaBand, PageHero, ProjectCard } from "@/components/blocks";
import { portfolioProjects } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";

const crumbs = [{ label: "Home", path: "/" }, { label: "Our work", path: "/portfolio" }];
const filters = ["All", "Business", "Marketplace", "Education", "Organisation", "E-Commerce", "Entertainment", "Software"];
const matches = (filter: string) => portfolioProjects.filter((project) => filter === "All" || project.category.includes(filter) || project.tags.some((tag) => tag.includes(filter)));
const schema = { "@context": "https://schema.org", "@type": "ItemList", name: "Websites and apps built by KenyaAdverts", numberOfItems: portfolioProjects.length, itemListElement: portfolioProjects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.title, url: project.url })) };

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <Seo title="Web Design Portfolio Kenya | Live Websites and Apps" description="See live websites and apps built by KenyaAdverts: a streaming platform, a marketplace, medical education sites, a Windows app and more." path="/portfolio" jsonLd={[breadcrumbSchema(crumbs), schema]} />
      <PageHero crumbs={crumbs} title="Websites and apps we have built" intro="Every project here is live. Open any of them on your phone and see how it feels to use."><Actions /></PageHero>
      <section className="band">
        <div className="wrap">
          <h2 className="sr-only">Projects</h2>
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`min-h-11 rounded-full border px-4 font-medium ${filter === item ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary"}`}>{item}</button>)}
          </div>
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">{matches(filter).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </div>
      </section>
      <CtaBand title="Want yours on this page next?" />
    </>
  );
}
