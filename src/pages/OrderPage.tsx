import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import Seo from "@/components/Seo";
import { PageHero } from "@/components/blocks";
import { FormResult, SelectField, TextArea, TextField } from "@/components/form";
import { WHATSAPP_ORDER_URL } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";
import { saveOrder, whatsappMessage, type FormStatus } from "@/lib/submit";

const crumbs = [{ label: "Home", path: "/" }, { label: "Get a quote", path: "/order" }];
const empty = { name: "", email: "", phone: "", country: "", websiteType: "", budget: "", timeline: "", requirements: "" };
const types: [string, string][] = [["Business Website", "Business website"], ["E-Commerce", "Online shop"], ["Church or Organisation", "Church or organisation"], ["School or Education", "School or education"], ["Portfolio or Personal Brand", "Portfolio or personal brand"], ["Custom Web Application", "Custom web application"], ["Marketplace", "Marketplace or classifieds"], ["Landing Page", "Landing page"], ["Website Improvement", "Improve an existing website"], ["Other", "Something else"]];
const budgets: [string, string][] = [["Under KES 10,000", "Under KES 10,000"], ["KES 10,000 - 25,000", "KES 10,000 to 25,000"], ["KES 25,000 - 50,000", "KES 25,000 to 50,000"], ["KES 50,000 - 100,000", "KES 50,000 to 100,000"], ["KES 100,000+", "Over KES 100,000"], ["Not sure", "Not sure yet"]];
const timelines: [string, string][] = [["ASAP", "As soon as possible"], ["1-2 weeks", "1 to 2 weeks"], ["2-4 weeks", "2 to 4 weeks"], ["1-2 months", "1 to 2 months"], ["Flexible", "I am flexible"]];

export default function OrderPage() {
  const { state } = useLocation();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<FormStatus>("idle");
  // Choices carried over from the homepage planner.
  useEffect(() => { if (state?.websiteType) setForm((current) => ({ ...current, websiteType: state.websiteType, requirements: current.requirements || state.requirements || "" })); }, [state]);
  const field = (key: keyof typeof empty, maxLength?: number) => ({ name: key, value: form[key], maxLength, onChange: (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value }) });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await saveOrder({ name: form.name.trim(), email: form.email.trim() || null, phone: form.phone.trim(), country: form.country.trim() || null, website_type: form.websiteType, budget: form.budget || null, timeline: form.timeline || null, requirements: form.requirements.trim() || null });
      setForm(empty);
      setStatus("sent");
    } catch { setStatus("failed"); }
  };

  return (
    <>
      <Seo title="Get a Website Quote in Kenya | KenyaAdverts" description="Tell us about your website, online shop or web application and get a clear scope and price. Free quote, with no obligation." path="/order" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} title="Get a quote" intro="Give us the basics. Only your name, phone number and project type are needed." />
      <section className="band">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <form onSubmit={submit} className="space-y-5">
            <h2 className="sr-only">Project details</h2>
            <div className="grid gap-5 sm:grid-cols-2"><TextField label="Your name" autoComplete="name" {...field("name", 100)} /><TextField label="Phone or WhatsApp" type="tel" autoComplete="tel" placeholder="07XX XXX XXX" {...field("phone", 20)} /></div>
            <SelectField label="What do you need?" placeholder="Choose a project type" options={types} {...field("websiteType")} />
            <TextArea label="Tell us about it" optional placeholder="What should the site do? Do you already have a domain, logo or photos?" {...field("requirements", 1000)} />
            <div className="grid gap-5 sm:grid-cols-2"><SelectField label="Budget" optional placeholder="Choose a range" options={budgets} {...field("budget")} /><SelectField label="When do you need it?" optional placeholder="Choose a time" options={timelines} {...field("timeline")} /></div>
            <div className="grid gap-5 sm:grid-cols-2"><TextField label="Email" type="email" autoComplete="email" optional {...field("email", 100)} /><TextField label="Country" autoComplete="country-name" optional placeholder="Kenya" {...field("country", 50)} /></div>
            <button type="submit" disabled={status === "sending"} className="btn-main w-full sm:w-auto">{status === "sending" ? "Sending" : "Send my request"}</button>
            <FormResult status={status} success="Request received. We will review it and contact you." whatsappUrl={whatsappMessage("Hi, I'd like a quote for a website.", { Name: form.name, Phone: form.phone, Email: form.email, Country: form.country, Project: form.websiteType, Budget: form.budget, Timeline: form.timeline, Details: form.requirements })} />
            <p className="text-sm text-muted-foreground">We use your details only to reply to you. See our <Link to="/privacy" className="underline">privacy page</Link>.</p>
          </form>
          <aside className="rounded-lg border border-border bg-muted p-7">
            <h2 className="text-xl font-bold">What happens next</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-bold marker:text-primary"><li>We read your request.</li><li>We ask about anything unclear.</li><li>You get a written scope and price.</li><li>Work starts once you agree.</li></ol>
            <p className="mt-7 border-t border-border pt-6">Rather talk? <a href={WHATSAPP_ORDER_URL} target="_blank" rel="noopener noreferrer" className="link">Message us on WhatsApp</a> or <Link to="/book-appointment" className="link">book a call</Link>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
