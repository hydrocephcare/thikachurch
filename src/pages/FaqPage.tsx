import Seo from "@/components/Seo";
import { Actions, CtaBand, FaqList, PageHero } from "@/components/blocks";
import { faqGroups } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

const crumbs = [{ label: "Home", path: "/" }, { label: "Questions", path: "/faq" }];

export default function FaqPage() {
  return (
    <>
      <Seo title="Website Design Questions Answered | KenyaAdverts" description="Straight answers on website prices, timelines, M-Pesa payments, hosting, ownership and support for websites built by KenyaAdverts in Kenya." path="/faq" jsonLd={[breadcrumbSchema(crumbs), faqSchema(faqGroups.flatMap((group) => group.items))]} />
      <PageHero crumbs={crumbs} title="Questions clients ask us" intro="Prices, timelines, payments and what happens after launch. If yours is not here, ask us on WhatsApp."><Actions /></PageHero>
      <div className="band wrap space-y-16">
        {faqGroups.map((group) => <section key={group.category} className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr]"><h2 className="h2">{group.category}</h2><FaqList items={group.items} /></section>)}
      </div>
      <CtaBand />
    </>
  );
}
