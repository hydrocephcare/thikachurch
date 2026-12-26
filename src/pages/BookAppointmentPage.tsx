import { Suspense, lazy, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { PageHero } from "@/components/blocks";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";

// Google sign-in needs the large Firebase library, so the form loads after the page.
const BookingForm = lazy(() => import("@/components/BookingForm"));
const crumbs = [{ label: "Home", path: "/" }, { label: "Book a consultation", path: "/book-appointment" }];
const loading = <p className="min-h-64 text-muted-foreground">Loading the booking form</p>;

export default function BookAppointmentPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <>
      <Seo title="Book a Website Consultation in Kenya | KenyaAdverts" description="Book a call with KenyaAdverts to plan your website, online shop or web application. Choose a date and time in East Africa Time." path="/book-appointment" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} title="Book a consultation" intro="Choose a time to talk through your website, its features and the likely cost." />
      <section className="band">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          {mounted ? <Suspense fallback={loading}><BookingForm /></Suspense> : loading}
          <aside className="rounded-lg border border-border bg-muted p-7">
            <h2 className="text-xl font-bold">How it works</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-bold marker:text-primary"><li>Sign in with Google, so we know the email is yours.</li><li>Choose a date and time (East Africa Time).</li><li>We check the slot and confirm with you.</li></ol>
            <h2 className="mt-7 text-xl font-bold">Useful to have ready</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5"><li>What your business or project does</li><li>One or two websites you like</li><li>A rough budget and deadline</li></ul>
            <p className="mt-7 border-t border-border pt-6">No Google account? <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to book a website consultation.")}`} target="_blank" rel="noopener noreferrer" className="link">Book on WhatsApp</a> or <Link to="/order" className="link">request a quote</Link>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
