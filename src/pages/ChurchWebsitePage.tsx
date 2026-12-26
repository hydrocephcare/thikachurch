import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { Actions, BrowserFrame, Checks, CtaBand, FaqSection, GuideList, PageHero, SectionHead } from "@/components/blocks";
import { projectById } from "@/lib/constants";
import { getBlogPostBySlug } from "@/lib/blogData";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { CHURCH_PATH } from "@/lib/routes";

const crumbs = [{ label: "Home", path: "/" }, { label: "Services", path: "/services" }, { label: "Churches and ministries", path: CHURCH_PATH }];
const description = "Church website design in Kenya from KES 5,000. Service times, sermons, events, live streaming and M-Pesa giving. See features, packages and FAQs.";
const project = projectById("mku-cu");
const guides = ["what-works-on-donation-pages-for-churches-and-ngos", "organisation-websites", "add-video-streaming-to-your-site-without-building-a-netflix"].map((slug) => getBlogPostBySlug(slug)!);

const features = [
  ["Works on every phone", "Most members and visitors will open the site on a phone. It should load fast and read well there first."],
  ["M-Pesa tithes and offerings", "Members give through an M-Pesa prompt on their phone, for tithes, offerings or special projects."],
  ["Sermon archive", "Upload audio or video, sort by date or series, and share each sermon on WhatsApp and Facebook."],
  ["Events and registration", "Show service times, midweek meetings, youth events and conferences, and let people register online."],
  ["About and leadership", "First-time visitors want to know who leads the church. Share your story, beliefs, vision and leaders."],
  ["Ministries and small groups", "Give each ministry its own space with meeting times, a contact person and a way to join."],
  ["Live streaming", "Embed YouTube or Facebook Live so members who cannot attend can still follow the service."],
  ["Blog and devotionals", "Publish teachings, devotionals and testimonies that members can share during the week."],
  ["Location and contacts", "Google Maps, phone, WhatsApp, email and service times together on one page."],
  ["Prayer requests", "A simple form that reaches your prayer team, with the choice to keep a request private."],
];

const packages = [
  { name: "Basic", price: "KES 5,000", audience: "Small churches of 50 to 200 members", delivery: "1 week", items: ["5 pages: Home, About, Sermons, Events, Contact", "Phone-first design", "Basic M-Pesa integration", "1 year of hosting and domain", "SSL certificate", "SEO setup", "WhatsApp support"] },
  { name: "Standard", price: "KES 35,000", audience: "Growing churches of 200 to 500 members", delivery: "2 weeks", items: ["Everything in Basic", "10 pages", "Sermon uploads, audio and video", "Event registration forms", "Photo gallery and blog", "Recurring M-Pesa giving", "Social media links", "Live streaming setup"] },
  { name: "Premium", price: "KES 75,000", audience: "Large churches of over 500 members", delivery: "3 to 4 weeks", items: ["Everything in Standard", "Unlimited pages", "Member portal with login", "Small group management", "Ministry directories", "Prayer wall and mobile app", "Advanced analytics", "Monthly updates and priority support"] },
];

const mistakes = [
  ["No clear next step", "Give every page one: Plan your visit, Listen now or Register here."],
  ["Old information", "Ask one person to update events and sermons every week, and set a reminder."],
  ["A wall of text on the homepage", "Lead with service times, the next event and the latest sermon. Move the history to its own page."],
  ["Hidden contact details", "Put your phone, WhatsApp and location where people see them on every page."],
  ["Slow pages", "Compress photos and avoid autoplay video. Test the site on a phone using mobile data."],
];

const faqs = [
  { q: "How much does a church website cost in Kenya?", a: "Ours start from KES 5,000 for the Basic package, KES 35,000 for Standard and KES 75,000 for Premium. The price depends on features such as sermon uploads, event registration and member logins." },
  { q: "How long does it take to build a church website?", a: "Basic sites take about 1 week, Standard sites about 2 weeks and Premium sites 3 to 4 weeks, once we have your content." },
  { q: "Can we update the website ourselves?", a: "Yes. You can upload sermons, add events, publish posts, change service times and swap photos. We train your team when the site goes live." },
  { q: "Is M-Pesa giving included?", a: "Basic M-Pesa integration is part of every package. Recurring giving starts from the Standard package." },
  { q: "What if we do not have a domain name?", a: "We help you choose one, such as yourchurch.co.ke, and register it. The first year of domain and hosting is included in our church packages." },
  { q: "What do we pay after the first year?", a: "Hosting renews yearly at KES 3,000 for Basic, KES 5,000 for Standard and KES 8,000 for Premium." },
  { q: "Can you help us write the content?", a: "Yes. We can write it from a phone interview, edit what you already have, or give you templates to fill in." },
  { q: "Do you serve churches outside Nairobi?", a: "Yes. We work with churches anywhere in Kenya, remotely through WhatsApp and online meetings." },
  { q: "How do we pay?", a: "By M-Pesa or bank transfer: 50% deposit to begin and 50% before launch." },
];

export default function ChurchWebsitePage() {
  return (
    <>
      <Seo title="Church Website Design in Kenya | From KES 5,000" description={description} path={CHURCH_PATH} jsonLd={[breadcrumbSchema(crumbs), serviceSchema({ name: "Church website design in Kenya", description, path: CHURCH_PATH, lowPrice: 5000 }), faqSchema(faqs)]} />
      <PageHero crumbs={crumbs} title="Church website design in Kenya" intro="When someone searches for a church nearby, your website should tell them when you meet, where you are and what to expect. We build sites that do that, and help members give and stay connected." aside={<div><BrowserFrame project={project} eager className="shadow-xl" /><p className="mt-3 text-sm text-muted-foreground">One of ours: <a href={project.url} target="_blank" rel="noopener noreferrer" className="link">{project.title}</a></p></div>}><Actions /></PageHero>

      <section className="band">
        <div className="wrap"><SectionHead title="What a good church website needs" intro="You do not need all ten on day one. Start with service times, location and contacts, then add the rest." />
          <dl className="grid gap-x-14 gap-y-8 md:grid-cols-2">{features.map(([title, text]) => <div key={title}><dt className="font-display text-xl font-bold">{title}</dt><dd className="mt-1 text-muted-foreground">{text}</dd></div>)}</dl>
        </div>
      </section>

      <section id="pricing" className="band border-y border-border bg-muted">
        <div className="wrap"><SectionHead title="Church website packages" />
          <div className="grid overflow-hidden rounded-lg border border-border bg-card lg:grid-cols-3">
            {packages.map((item) => <div key={item.name} className="border-b border-border p-7 last:border-0 lg:border-b-0 lg:border-r"><h3 className="text-lg font-bold">{item.name}</h3><p className="mt-3 font-display text-4xl font-extrabold tracking-tight"><span className="mr-2 text-base font-semibold tracking-normal text-muted-foreground">from</span>{item.price}</p><p className="mt-3 text-muted-foreground">{item.audience}. Ready in {item.delivery}.</p><div className="mt-6"><Checks items={item.items} /></div></div>)}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr]"><h2 className="h2">Mistakes to avoid</h2>
          <dl className="border-t border-border">{mistakes.map(([title, text]) => <div key={title} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[15rem_1fr] sm:gap-6"><dt className="font-display text-lg font-bold">{title}</dt><dd className="text-muted-foreground">{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="band border-y border-border bg-muted">
        <div className="wrap grid gap-10 md:grid-cols-2 lg:gap-20">
          <div><h2 className="text-2xl font-bold">Building it yourself</h2><p className="mt-3 text-lg leading-relaxed text-muted-foreground">A website builder costs less at the start and gives you full control. Someone on your team will need time to learn it, set up hosting and keep it updated, and M-Pesa giving is hard to add. It suits a small church with a volunteer who enjoys this work.</p></div>
          <div><h2 className="text-2xl font-bold">Having us build it</h2><p className="mt-3 text-lg leading-relaxed text-muted-foreground">You pay more at the start, and get a finished site with giving, sermons and events already working, plus training for your team. It suits a church that wants to launch soon without relying on one volunteer.</p></div>
        </div>
      </section>

      <FaqSection title="Church website questions" items={faqs} />
      <section className="band border-t border-border"><div className="wrap"><SectionHead title="Useful guides" /><GuideList posts={guides} /><p className="mt-12">Running an NGO, club or school? See <Link to="/school-website-design-kenya" className="link">school websites</Link> and <Link to="/business-website-design-kenya" className="link">business websites</Link>.</p></div></section>
      <CtaBand title="Tell us about your church" text="Send your church name, location and the features you need. We reply with a clear price." />
    </>
  );
}
