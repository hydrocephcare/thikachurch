import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { Actions, BrowserFrame, Checks, CtaBand, FaqSection, PageHero } from "@/components/blocks";
import { projectById } from "@/lib/constants";
import { breadcrumbSchema, faqSchema, organizationSchema } from "@/lib/schema";

const crumbs = [{ label: "Home", path: "/" }, { label: "About", path: "/about" }];
const values = [
  ["We start with the goal", "Enquiries, sales, bookings, information or a workflow. The site is designed around that job."],
  ["We know how Kenya buys", "Phones first, WhatsApp for questions and M-Pesa for payment. We plan for all three."],
  ["We keep it practical", "We choose tools that fit the project, so the site stays easy to maintain and extend."],
  ["You talk to us directly", "WhatsApp, email and project reviews, with the people doing the work."],
];
const faqs = [
  { q: "What types of websites do you build?", a: "Business websites, online shops, church and organisation websites, school and education platforms, portfolios, marketplaces, streaming sites and custom web applications." },
  { q: "Can you improve my existing website?", a: "Yes. We can redesign pages, improve the mobile experience, fix bugs, speed it up, add features and restructure content." },
  { q: "What do I need to start?", a: "Tell us what your business or project does, what the website should achieve, your approximate budget and any sites you like. We help define the next step." },
];

export default function AboutPage() {
  return (
    <>
      <Seo title="About KenyaAdverts | Web Design Studio in Kenya" description="KenyaAdverts is a Kenyan web design and development studio building websites, online shops, education platforms and web applications." path="/about" jsonLd={[breadcrumbSchema(crumbs), organizationSchema, faqSchema(faqs)]} />
      <PageHero crumbs={crumbs} title="A Kenyan studio that builds useful websites" intro="KenyaAdverts designs and develops websites for businesses, organisations and individuals. Some are five simple pages. Others are full platforms with logins, payments and video." aside={<BrowserFrame project={projectById("kenyaadverts-com")} eager className="shadow-xl" />}><Actions /></PageHero>
      <section className="band">
        <div className="wrap"><h2 className="h2">How we think about the work</h2><dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">{values.map(([title, text]) => <div key={title}><dt className="font-display text-xl font-bold">{title}</dt><dd className="mt-1 text-lg text-muted-foreground">{text}</dd></div>)}</dl></div>
      </section>
      <section className="band border-y border-border bg-muted">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="h2">Your website should have a job</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">A business website should help people understand what you offer and contact you. A shop should make it easy to buy. An organisation site should make information easy to find. An application should remove work you do by hand today.</p><Link to="/portfolio" className="link mt-6 inline-block text-lg">See the sites we have built</Link></div>
          <div className="self-center text-lg"><Checks items={["Clear messages", "Easy to use on a phone", "Fast-loading pages", "Obvious next steps", "Readable by Google", "Room to grow"]} columns /></div>
        </div>
      </section>
      <FaqSection items={faqs} />
      <CtaBand />
    </>
  );
}
