import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { PageHero } from "@/components/blocks";
import { FormResult, TextArea, TextField } from "@/components/form";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/constants";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { saveContact, whatsappMessage, type FormStatus } from "@/lib/submit";

const crumbs = [{ label: "Home", path: "/" }, { label: "Contact", path: "/contact" }];
const empty = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<FormStatus>("idle");
  const field = (key: keyof typeof empty, maxLength: number) => ({ name: key, value: form[key], maxLength, onChange: (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value }) });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await saveContact({ name: form.name.trim(), email: form.email.trim() || null, subject: form.subject.trim() || null, message: form.message.trim() });
      setForm(empty);
      setStatus("sent");
    } catch { setStatus("failed"); }
  };

  return (
    <>
      <Seo title="Contact KenyaAdverts | Web Designers in Kenya" description="Talk to KenyaAdverts about a website, online shop or web application. WhatsApp or call +254 115 475 543, or send a message online." path="/contact" jsonLd={[breadcrumbSchema(crumbs), organizationSchema]} />
      <PageHero crumbs={crumbs} title="Talk to us" intro="WhatsApp is the quickest way to reach us. You can also call, email or use the form." />
      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-main"><WhatsAppIcon />WhatsApp us</a>
            <dl className="mt-9 space-y-6 text-lg">
              <div><dt className="text-base text-muted-foreground">Phone and WhatsApp</dt><dd><a href={`tel:+${WHATSAPP_NUMBER}`} className="font-semibold hover:underline">{PHONE_DISPLAY}</a></dd></div>
              <div><dt className="text-base text-muted-foreground">Email</dt><dd><a href={`mailto:${EMAIL}`} className="font-semibold hover:underline">{EMAIL}</a></dd></div>
              <div><dt className="text-base text-muted-foreground">Where we work</dt><dd className="font-semibold">Across Kenya, and remotely elsewhere</dd></div>
            </dl>
            <div className="mt-9 border-t border-border pt-7"><p>Ready with project details? <Link to="/order" className="link">Get a quote</Link></p><p className="mt-3">Prefer a scheduled call? <Link to="/book-appointment" className="link">Book a consultation</Link></p></div>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <h2 className="h2">Send a message</h2>
            <div className="grid gap-5 sm:grid-cols-2"><TextField label="Your name" autoComplete="name" {...field("name", 100)} /><TextField label="Email" type="email" autoComplete="email" optional {...field("email", 100)} /></div>
            <TextField label="Subject" optional {...field("subject", 100)} />
            <TextArea label="Message" {...field("message", 1000)} />
            <button type="submit" disabled={status === "sending"} className="btn-main w-full sm:w-auto">{status === "sending" ? "Sending" : "Send message"}</button>
            <FormResult status={status} success="Message received. We will get back to you soon." whatsappUrl={whatsappMessage("Hello, I'd like to make an enquiry.", { Name: form.name, Email: form.email, Subject: form.subject, Message: form.message })} />
          </form>
        </div>
      </section>
    </>
  );
}
