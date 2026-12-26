import { SITE } from "@/lib/site";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "KenyaAdverts",
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  description: "Website design and web application development in Kenya.",
  telephone: "+254115475543",
  email: "hello@kenyaadverts.co.ke",
  areaServed: { "@type": "Country", name: "Kenya" },
  contactPoint: { "@type": "ContactPoint", telephone: "+254115475543", email: "hello@kenyaadverts.co.ke", contactType: "sales", areaServed: "KE", availableLanguage: ["English", "Swahili"] },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "KenyaAdverts",
  url: `${SITE}/`,
  publisher: { "@id": `${SITE}/#organization` },
  inLanguage: "en-KE",
};

export type Crumb = { label: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.label, item: `${SITE}${crumb.path}` })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}

export function serviceSchema({ name, description, path, areaServed, lowPrice }: { name: string; description: string; path: string; areaServed?: object; lowPrice?: number }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE}${path}`,
    provider: { "@id": `${SITE}/#organization`, "@type": "Organization", name: "KenyaAdverts" },
    areaServed: areaServed ?? { "@type": "Country", name: "Kenya" },
    ...(lowPrice ? { offers: { "@type": "Offer", priceCurrency: "KES", priceSpecification: { "@type": "PriceSpecification", minPrice: lowPrice, priceCurrency: "KES" } } } : {}),
  };
}
