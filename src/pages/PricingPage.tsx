import Seo from "@/components/Seo";
import { Actions, CtaBand, FaqSection, GuideList, PageHero, PriceTable, SectionHead } from "@/components/blocks";
import { getBlogPostBySlug } from "@/lib/blogData";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { faqGroups } from "@/lib/faqs";

const crumbs = [{ label: "Home", path: "/" }, { label: "Pricing", path: "/pricing" }];
const description = "Website prices in Kenya: starter sites from KES 5,000, business websites from KES 15,000, shops and web apps quoted on scope. See what each includes.";
const guides = ["how-much-should-a-small-business-website-really-cost-in-kenya", "choosing-hosting-for-a-kenyan-business-what-really-matters", "how-to-choose-website-developer"].map((slug) => getBlogPostBySlug(slug)!);
const affects = [
  ["Number of pages", "Five pages cost less than fifteen. Start with the pages customers need and add more later."],
  ["Content", "If your text and photos are ready, the work is faster. If not, we can help you write it."],
  ["Payments", "M-Pesa or card checkout needs extra setup and testing, so it is priced as its own item."],
  ["Logins and dashboards", "Once users have accounts, the site becomes an application and takes longer to build."],
  ["Domain and hosting", "These are yearly costs paid to a provider. We tell you what applies to your project in the quote."],
];

export default function PricingPage() {
  return (
    <>
      <Seo title="Website Design Prices in Kenya | From KES 5,000 | KenyaAdverts" description={description} path="/pricing" jsonLd={[breadcrumbSchema(crumbs), serviceSchema({ name: "Website design in Kenya", description, path: "/pricing", lowPrice: 5000 }), faqSchema(faqGroups[0].items)]} />
      <PageHero crumbs={crumbs} title="What a website costs in Kenya" intro="Our starting prices, what each one includes, and what makes a project cost more."><Actions quote="Get an exact quote" /></PageHero>
      <section className="band"><div className="wrap"><h2 className="sr-only">Our prices</h2><PriceTable /><p className="mt-5 text-muted-foreground">These are starting prices. You approve a written scope and the full figure before any work begins.</p></div></section>
      <section className="band border-y border-border bg-muted">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="h2">What changes the price</h2>
          <dl className="border-t border-border">{affects.map(([title, text]) => <div key={title} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[13rem_1fr]"><dt className="font-display text-lg font-bold">{title}</dt><dd className="text-muted-foreground">{text}</dd></div>)}</dl>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="h2">How we compare</h2>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
            <p>From prices that Kenyan web designers publish, small business websites commonly range from about KES 10,000 to KES 80,000. Shops and marketplaces often start around KES 90,000 and go up with scope.</p>
            <p>Our KES 5,000 starter site sits below that range because the scope is small and fixed, not because corners are cut. If you need more than about five pages, a business website is the better fit.</p>
            <p className="border-l-4 border-highlight pl-5 font-medium">Be careful with any quote, including ours, that does not say exactly what is included. Ask about SEO, mobile layout and support after launch before you compare numbers.</p>
          </div>
        </div>
      </section>
      <div className="border-t border-border"><FaqSection title="Pricing questions" items={faqGroups[0].items} /></div>
      <section className="band border-t border-border"><div className="wrap"><SectionHead title="Plan your budget" /><GuideList posts={guides} /></div></section>
      <CtaBand />
    </>
  );
}
