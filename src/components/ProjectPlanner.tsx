import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";

const goals = [
  { label: "Grow my business", result: "A business website", type: "Business Website", text: "Pages that explain what you do, build trust and bring in enquiries.", path: "/business-website-design-kenya" },
  { label: "Sell products online", result: "An online shop", type: "E-Commerce", text: "A mobile-first shop with products, checkout, payments and order management.", path: "/ecommerce-website-design-kenya" },
  { label: "Represent an organisation", result: "An organisation website", type: "Church or Organisation", text: "A home for your programmes, news, events and community.", path: "/church-website-design-kenya" },
  { label: "Build an education platform", result: "An education website", type: "School or Education", text: "Resources, admissions and news for students, parents and teachers.", path: "/school-website-design-kenya" },
  { label: "Replace manual work", result: "A custom web application", type: "Custom Web Application", text: "Your workflow in software, with logins, dashboards and reports.", path: "/custom-web-application-development-kenya" },
  { label: "Show my own work", result: "A portfolio website", type: "Portfolio or Personal Brand", text: "Your work, services and contact details, presented properly.", path: "/portfolio-website-design-worldwide" },
];

const features = ["M-Pesa or online payments", "Bookings or appointments", "Enquiry forms", "Admin dashboard", "Product catalogue", "Blog, news or resources"];

export default function ProjectPlanner() {
  const [goalIndex, setGoalIndex] = useState<number | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const goal = goalIndex === null ? null : goals[goalIndex];
  const requirements = picked.length ? `Features I need: ${picked.join(", ")}.` : "";
  const message = goal ? `Hi, I'd like ${goal.result.toLowerCase()}. ${requirements}`.trim() : "";
  const toggle = (feature: string) => setPicked((current) => current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <div>
        <h2 className="h2">Not sure what you need?</h2>
        <p className="mt-3 text-lg text-muted-foreground">Choose a goal and any features. We will suggest where to start.</p>
        <fieldset className="mt-8">
          <legend className="font-semibold">What should the website do?</legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {goals.map((item, index) => (
              <label key={item.label} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-input bg-background px-4 font-medium hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/40">
                <input type="radio" name="goal" className="sr-only" checked={goalIndex === index} onChange={() => setGoalIndex(index)} />{item.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-7">
          <legend className="font-semibold">Any of these? <span className="font-normal text-muted-foreground">Optional</span></legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {features.map((feature) => (
              <label key={feature} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-input bg-background px-4 hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-accent has-[:checked]:font-semibold has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/40">
                <input type="checkbox" className="peer sr-only" checked={picked.includes(feature)} onChange={() => toggle(feature)} /><Check className="hidden h-4 w-4 text-primary peer-checked:block" aria-hidden="true" />{feature}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div aria-live="polite" className="flex flex-col justify-center rounded-lg border border-border bg-background p-7 md:p-9">
        {goal ? (
          <>
            <p className="text-muted-foreground">We suggest</p>
            <p className="mt-1 font-display text-3xl font-bold">{goal.result}</p>
            <p className="mt-3 text-muted-foreground">{goal.text}</p>
            {picked.length > 0 && <p className="mt-3"><span className="font-semibold">With:</span> {picked.join(", ")}</p>}
            <div className="mt-7 flex flex-col gap-3">
              <Link to="/order" state={{ websiteType: goal.type, requirements }} className="btn-main">Get a quote for this</Link>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn-line"><WhatsAppIcon />Send this on WhatsApp</a>
              <Link to={goal.path} className="link mt-2 self-start">What this includes</Link>
            </div>
          </>
        ) : (
          <>
            <p className="font-display text-2xl font-bold">Your suggestion appears here</p>
            <p className="mt-2 text-muted-foreground">Pick a goal to see it. You can then send your choices to us in one tap.</p>
          </>
        )}
      </div>
    </div>
  );
}
