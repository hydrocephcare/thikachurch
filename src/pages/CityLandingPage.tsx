import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { Actions, CtaBand, FaqSection, PageHero, PriceTable, SectionHead, ServiceRows } from "@/components/blocks";
import { cityPages } from "@/lib/cityPages";
import { serviceMenu } from "@/lib/serviceMenu";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

const services = serviceMenu.flatMap((group) => group.items);
const popular: Record<string, string[]> = {
  "web-design-nairobi": ["/business-website-design-kenya", "/ecommerce-website-design-kenya", "/custom-web-application-development-kenya", "/web-design-for-startups"],
  "web-design-mombasa": ["/business-website-design-kenya", "/landing-page-design-worldwide", "/ecommerce-website-design-kenya", "/website-redesign-worldwide"],
  "web-design-kisumu": ["/affordable-website-design", "/school-website-design-kenya", "/church-website-design-kenya", "/ecommerce-website-design-kenya"],
  "web-design-eldoret": ["/business-website-design-kenya", "/marketplace-website-development-kenya", "/ecommerce-website-design-kenya", "/custom-web-application-development-kenya"],
  "web-design-nakuru": ["/affordable-website-design", "/school-website-design-kenya", "/ecommerce-website-design-kenya", "/seo-website-development"],
};

export default function CityLandingPage({ slug }: { slug: string }) {
  const city = cityPages[slug];
  const path = `/${slug}`;
  const crumbs = [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: city.name, path }];
  const faqs = [
    { q: `How much does a website cost in ${city.name}?`, a: `The same as anywhere else in Kenya. Starter websites begin from KES 5,000, business websites from KES 15,000, and shops or custom systems are quoted once we agree the scope.` },
    { q: `Do we need to meet in person in ${city.name}?`, a: "No. We work through WhatsApp, calls and email, and you review the site on your own phone at every stage." },
    { q: "Will people nearby find my business on Google?", a: `We set up the pages so Google can read them and understand where you work. You should also claim a free Google Business Profile, which is what puts you on the map when someone in ${city.name} searches. We can help you set it up.` },
  ];

  return (
    <>
      <Seo title={city.title} description={city.description} path={path} jsonLd={[breadcrumbSchema(crumbs), serviceSchema({ name: city.heading, description: city.description, path, areaServed: { "@type": "City", name: city.name }, lowPrice: 5000 }), faqSchema(faqs)]} />
      <PageHero crumbs={crumbs} title={city.heading} intro={city.intro}><Actions /></PageHero>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="h2">What matters for a {city.name} business</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">{city.context}</p></div>
          <dl className="space-y-7">{city.localPoints.map((point) => <div key={point.title}><dt className="font-display text-xl font-bold">{point.title}</dt><dd className="mt-1 text-muted-foreground">{point.text}</dd></div>)}</dl>
        </div>
      </section>
      <section className="band border-y border-border bg-muted">
        <div className="wrap"><SectionHead title={`Good starting points in ${city.name}`} link={{ to: "/services", label: "All services" }} /><ServiceRows items={popular[slug].map((item) => services.find((service) => service.path === item)!)} /></div>
      </section>
      <section className="band"><div className="wrap"><SectionHead title="Prices" link={{ to: "/pricing", label: "Pricing in detail" }} /><PriceTable /></div></section>
      <div className="border-t border-border"><FaqSection title={`Web design in ${city.name}: questions`} items={faqs} /></div>
      <section className="border-t border-border py-12"><div className="wrap flex flex-wrap items-baseline gap-x-7 gap-y-3"><h2 className="text-xl font-bold">Other towns</h2>{Object.entries(cityPages).filter(([other]) => other !== slug).map(([other, item]) => <Link key={other} to={`/${other}`} className="link">Web design in {item.name}</Link>)}</div></section>
      <CtaBand title={`Have a project in ${city.name}?`} />
    </>
  );
}
