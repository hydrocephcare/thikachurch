import Seo from "@/components/Seo";
import { PageHero } from "@/components/blocks";
import { EMAIL } from "@/lib/constants";

const crumbs = [{ label: "Home", path: "/" }, { label: "Privacy", path: "/privacy" }];

export default function PrivacyPage() {
  return (
    <>
      <Seo title="Privacy | KenyaAdverts" description="What personal details KenyaAdverts collects through its website forms, why we collect them, where they are stored and how to have them removed." path="/privacy" />
      <PageHero crumbs={crumbs} title="Privacy" intro="What we collect through this website, and why." />
      <div className="wrap band"><div className="prose max-w-[44rem]">
        <h2 className="!mt-0">What we collect</h2>
        <p>Only what you type into our contact, quote and booking forms: your name, phone number, email address and details of your project. If you book a consultation, you sign in with Google and we receive your name and email address from your Google account. We never see your Google password.</p>
        <h2>Why we collect it</h2>
        <p>To reply to you, prepare a quote and arrange a call. We do not sell your details.</p>
        <h2>Where it is stored</h2>
        <p>Form submissions are stored in a database hosted by Supabase. Google sign-in is handled by Firebase, a Google service. Messages you send on WhatsApp are handled by WhatsApp under its own terms. These providers may store data outside Kenya.</p>
        <h2>On your device</h2>
        <p>We save your light or dark mode choice in your browser. If you sign in to book a call, Firebase also keeps you signed in on that browser.</p>
        <h2>Your choices</h2>
        <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> to ask for a copy of your details, correct them or have them deleted. The Data Protection Act, 2019 also gives you the right to complain to the Office of the Data Protection Commissioner.</p>
      </div></div>
    </>
  );
}
