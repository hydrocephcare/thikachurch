import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { Actions, BrowserFrame, Checks, CtaBand, FaqSection, GuideList, PageHero, ProjectCard, SectionHead } from "@/components/blocks";
import { servicePages } from "@/lib/servicePages";
import { projectById } from "@/lib/constants";
import { getBlogPostBySlug } from "@/lib/blogData";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { CHURCH_PATH } from "@/lib/routes";

const steps = [
  ["Understand the goal", "We agree the audience, pages, content and features with you before design starts."],
  ["Design and build", "You see the site in stages and approve the important decisions as they come up."],
  ["Test and launch", "We test on real phones, check forms and payments, connect your domain and go live."],
];

export default function ServiceLandingPage({ slug }: { slug: string }) {
  const page = servicePages[slug];
  const path = `/${slug}`;
  const crumbs = [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: page.label, path }];
  const [mainProject, ...otherProjects] = page.projects.map(projectById);
  const guides = page.guides.map((guide) => getBlogPostBySlug(guide)!);
  const amount = Number(page.price.match(/KES ([\d,]+)/)?.[1].replace(",", "")) || undefined;
  const linkTo = (item: string) => `/${item}` === CHURCH_PATH ? "Church websites" : servicePages[item].label;

  return (
    <>
      <Seo title={page.title} description={page.description} path={path} jsonLd={[breadcrumbSchema(crumbs), serviceSchema({ name: page.heading, description: page.description, path, lowPrice: amount }), faqSchema(page.faqs)]} />
      <PageHero crumbs={crumbs} title={page.heading} intro={page.intro} aside={mainProject && (
        <div>
          <BrowserFrame project={mainProject} eager className="shadow-xl" />
          <p className="mt-3 text-sm text-muted-foreground">One of ours: <a href={mainProject.url} target="_blank" rel="noopener noreferrer" className="link">{mainProject.title}</a></p>
        </div>
      )}>
        <Actions />
      </PageHero>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="h2 mb-7">What you get</h2>
            <div className="text-lg"><Checks items={page.features} columns /></div>
            <h2 className="mb-5 mt-14 text-2xl font-bold">Who it suits</h2>
            <Checks items={page.audience} columns />
          </div>
          <aside className="self-start rounded-lg border border-border bg-muted p-7">
            <h2 className="text-base font-semibold text-muted-foreground">Price</h2>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">{page.price}</p>
            <p className="mt-3 text-muted-foreground">{amount ? "The final figure depends on the number of pages and the features you choose." : "The price depends on features, content and integrations. We agree it with you before work starts."}</p>
            <h2 className="mt-7 font-bold">Included in every project</h2>
            <div className="mt-3"><Checks items={["Phone-first design", "SEO setup for every page", "Fast loading on mobile data", "Launch and handover help"]} /></div>
            <Link to="/pricing" className="link mt-7 inline-block">Compare prices</Link>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-muted py-14 md:py-20">
        <div className="wrap">
          <h2 className="h2">How we work</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], index) => <li key={title}><span className="font-display text-2xl font-extrabold text-primary" aria-hidden="true">{index + 1}</span><h3 className="mt-1 text-xl font-bold">{title}</h3><p className="mt-2 text-muted-foreground">{text}</p></li>)}
          </ol>
        </div>
      </section>

      {otherProjects.length > 0 && (
        <section className="band pb-0 md:pb-0"><div className="wrap"><SectionHead title="More of our work like this" link={{ to: "/portfolio", label: "All projects" }} /><div className="grid gap-8 md:grid-cols-2">{otherProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></div></section>
      )}

      <FaqSection title="Questions about this service" items={page.faqs} />

      <section className="band border-t border-border">
        <div className="wrap">
          <SectionHead title="Useful guides" />
          <GuideList posts={guides} />
          <h2 className="mt-14 text-xl font-bold">Related services</h2>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">{page.related.map((item) => <li key={item}><Link to={`/${item}`} className="link">{linkTo(item)}</Link></li>)}</ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
