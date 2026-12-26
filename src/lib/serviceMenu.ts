import { servicePages, type ServiceGroup } from "@/lib/servicePages";
import { CHURCH_PATH } from "@/lib/routes";

export interface MenuItem { label: string; path: string; price: string; summary: string }

const order: ServiceGroup[] = ["Websites", "Selling online", "Organisations", "Media", "Software", "Improve a site"];

const church: MenuItem = {
  label: "Churches and ministries",
  path: CHURCH_PATH,
  price: "From KES 5,000",
  summary: "Service times, sermons, events and M-Pesa giving in one place.",
};

/** First sentence of the page intro, used as a one-line summary in lists. */
const firstSentence = (text: string) => text.match(/^.*?[.?!](?=\s|$)/)?.[0] ?? text;

export const serviceMenu: { title: ServiceGroup; items: MenuItem[] }[] = order.map((title) => ({
  title,
  items: [
    ...(title === "Organisations" ? [church] : []),
    ...Object.entries(servicePages)
      .filter(([, page]) => page.group === title)
      .map(([slug, page]) => ({ label: page.label, path: `/${slug}`, price: page.price, summary: firstSentence(page.intro) })),
  ],
}));
