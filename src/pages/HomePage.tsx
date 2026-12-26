import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import ProjectPlanner from "@/components/ProjectPlanner";
import { Actions, BrowserFrame, CtaBand, FaqSection, GuideList, PriceTable, ProjectCard, SectionHead, ServiceRows } from "@/components/blocks";
import { portfolioProjects, projectById } from "@/lib/constants";
import { getBlogPostBySlug } from "@/lib/blogData";
import { cityPages } from "@/lib/cityPages";
import { serviceMenu } from "@/lib/serviceMenu";
import { faqSchema, organizationSchema, websiteSchema } from "@/lib/schema";
import { homeFaqs } from "@/lib/faqs";

const heroProjects = ["avant-cinema", "ompath-study"].map(projectById);
const shown = ["kenyaadverts-com", "mku-cu", "medlife-echos"].map(projectById);
const mainServices = ["/business-website-design-kenya", "/ecommerce-website-design-kenya", "/school-website-design-kenya", "/church-website-design-kenya", "/marketplace-website-development-kenya", "/custom-web-application-development-kenya", "/video-streaming-website-kenya", "/website-redesign-worldwide"];
const allServices = serviceMenu.flatMap((group) => group.items);
const guides = ["how-much-should-a-small-business-website-really-cost-in-kenya", "paybill-vs-till-number-which-is-best-for-your-kenyan-online-store", "understanding-kenyas-data-protection-act-for-your-website"].map((slug) => getBlogPostBySlug(slug)!);

const steps = [
  ["Tell us what you need", "Share your business, the pages you want and your budget on WhatsApp or through the quote form."],
  ["Agree the scope and price", "You get a clear list of what is included and what it costs before any work starts."],
  ["We design and build", "You review the site in stages, on your own phone, and ask for changes as we go."],
  ["Launch and support", "We connect your domain, put the site live and show you how to update it."],
];

const reasons = [
  ["Made for phones first", "Most of your customers will open the site on a phone using mobile data, so that is where we start."],
  ["Found on Google", "Every page gets a proper title, clean address and fast loading, so search engines can read it."],
  ["M-Pesa ready", "Take payments, deposits, bookings or giving through M-Pesa when your project needs it."],
  ["You own it", "Once the project is complete and paid for, the code, domain and content are yours."],
];

export default function HomePage() {
  return (
    <>
      <Seo
        title="Website Design in Kenya | Websites from KES 5,000 | KenyaAdverts"
        description="Website design in Kenya for businesses, shops, schools and churches. Mobile-first, M-Pesa-ready and built to be found on Google, from KES 5,000."
        path="/"
        jsonLd={[organizationSchema, websiteSchema, faqSchema(homeFaqs)]}
      />

      <section className="overflow-hidden border-b border-border bg-muted">
        <div className="wrap grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h1 className="h1">Website design in Kenya, from <span className="whitespace-nowrap bg-[linear-gradient(transparent_68%,hsl(var(--highlight)/0.75)_68%,hsl(var(--highlight)/0.75)_94%,transparent_94%)] dark:bg-none dark:text-highlight">KES 5,000</span></h1>
            <p className="lede mt-6 max-w-xl">We design and build websites, online shops and web applications for Kenyan businesses, schools, churches and organisations. Clear price first, then the work.</p>
            <Actions className="mt-8" />
            <p className="mt-6 text-muted-foreground">Prefer to see prices? <Link to="/pricing" className="link">Compare what each package includes</Link></p>
          </div>
          <div className="relative pb-14 sm:pb-20 lg:-mr-24">
            <BrowserFrame project={heroProjects[0]} eager className="ml-[12%] shadow-xl" />
            <BrowserFrame project={heroProjects[1]} eager className="absolute bottom-0 left-0 w-[58%] shadow-xl" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="What we build" intro="Pick the closest match. Each page explains what you get, what it costs and what to have ready." link={{ to: "/services", label: `See all ${allServices.length} services` }} />
          <ServiceRows items={mainServices.map((path) => allServices.find((item) => item.path === path)!)} />
        </div>
      </section>

      <section className="band border-y border-border bg-muted">
        <div className="wrap">
          <SectionHead title="Sites we have built" intro="All of these are live. Open them and judge for yourself." link={{ to: "/portfolio", label: `See all ${portfolioProjects.length} projects` }} />
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">{shown.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="What a website costs" intro="Starting prices for sites with an agreed scope. You know the full figure before we begin." link={{ to: "/pricing", label: "Pricing in detail" }} />
          <PriceTable />
        </div>
      </section>

      <section id="project-planner" className="band border-y border-border bg-muted">
        <div className="wrap"><ProjectPlanner /></div>
      </section>

      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">How a project runs</h2>
            <ol className="mt-8 space-y-7">
              {steps.map(([title, text], index) => (
                <li key={title} className="grid grid-cols-[2.5rem_1fr]">
                  <span className="font-display text-2xl font-extrabold text-primary" aria-hidden="true">{index + 1}</span>
                  <div><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-muted-foreground">{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="h2">What every site includes</h2>
            <dl className="mt-8 space-y-7">
              {reasons.map(([title, text]) => <div key={title}><dt className="font-display text-xl font-bold">{title}</dt><dd className="mt-1 text-muted-foreground">{text}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted py-12">
        <div className="wrap flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-2xl font-bold">We work with clients in every county</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">{Object.entries(cityPages).map(([slug, city]) => <li key={slug}><Link to={`/${slug}`} className="link">Web design in {city.name}</Link></li>)}</ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="Read before you buy" intro="The guides people find us through most often." link={{ to: "/blog", label: "All guides" }} />
          <GuideList posts={guides} />
        </div>
      </section>

      <div className="border-t border-border"><FaqSection items={homeFaqs} /></div>
      <CtaBand />
    </>
  );
}
