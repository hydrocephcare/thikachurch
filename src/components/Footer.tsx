import { Link } from "react-router-dom";
import Brand from "@/components/Brand";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/lib/constants";
import { cityPages } from "@/lib/cityPages";
import { CHURCH_PATH } from "@/lib/routes";

const columns = [
  { title: "Popular services", links: [["Business websites", "/business-website-design-kenya"], ["Online shops", "/ecommerce-website-design-kenya"], ["School websites", "/school-website-design-kenya"], ["Church websites", CHURCH_PATH], ["Web applications", "/custom-web-application-development-kenya"], ["Website redesign", "/website-redesign-worldwide"], ["All services", "/services"]] },
  { title: "Where we work", links: [...Object.entries(cityPages).map(([slug, city]) => [`Web design in ${city.name}`, `/${slug}`]), ["Outside Kenya", "/website-design-worldwide"]] },
  { title: "Company", links: [["About", "/about"], ["Our work", "/portfolio"], ["Pricing", "/pricing"], ["Guides", "/blog"], ["Questions", "/faq"], ["Book a call", "/book-appointment"], ["Contact", "/contact"]] },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-muted-foreground">Websites, online shops and web applications for businesses and organisations across Kenya.</p>
          <ul className="mt-5 space-y-1">
            <li><a className="inline-block py-1 hover:underline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE_DISPLAY}</a></li>
            <li><a className="inline-block py-1 hover:underline" href={`tel:+${WHATSAPP_NUMBER}`}>Call {PHONE_DISPLAY}</a></li>
            <li><a className="inline-block py-1 hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-base font-bold">{column.title}</h2>
            <ul className="mt-3">{column.links.map(([label, href]) => <li key={href}><Link to={href} className="inline-block py-1.5 text-muted-foreground hover:text-foreground hover:underline">{label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} KenyaAdverts</p>
        <Link to="/privacy" className="hover:underline">Privacy</Link>
      </div>
    </footer>
  );
}
