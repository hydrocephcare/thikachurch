import Seo from "@/components/Seo";
import { Actions, CtaBand, PageHero, ServiceRows } from "@/components/blocks";
import { serviceMenu } from "@/lib/serviceMenu";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const crumbs = [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }];
const items = serviceMenu.flatMap((group) => group.items);
const tools = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Python and Django", "Supabase", "Vercel", "WordPress", "M-Pesa API"];
const listSchema = { "@context": "https://schema.org", "@type": "ItemList", name: "Web design and development services", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, url: `${SITE}${item.path}` })) };

export default function ServicesPage() {
  return (
    <>
      <Seo title="Web Design and Development Services in Kenya | KenyaAdverts" description="Business websites, online shops, school and church sites, marketplaces, streaming platforms, web applications, redesigns and maintenance in Kenya." path="/services" jsonLd={[breadcrumbSchema(crumbs), listSchema]} />
      <PageHero crumbs={crumbs} title="Web design and development services" intro="From a five-page starter site to a full web application. Choose a service to see what is included and what it costs."><Actions /></PageHero>
      <div className="band wrap space-y-16">
        {serviceMenu.map((group) => <section key={group.title}><h2 className="h2 mb-6">{group.title}</h2><ServiceRows items={group.items} /></section>)}
      </div>
      <section className="border-t border-border bg-muted py-14">
        <div className="wrap grid gap-6 lg:grid-cols-[0.7fr_1.3fr]"><h2 className="text-2xl font-bold">Tools we work with</h2><div><p className="text-lg">{tools.join(", ")}.</p><p className="mt-2 text-muted-foreground">We choose what suits the project, not one stack for everything.</p></div></div>
      </section>
      <CtaBand title="Not sure which one fits?" text="Describe your idea and who it is for. We will point you to the simplest option that does the job." />
    </>
  );
}
