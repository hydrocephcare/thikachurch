export interface CityPage {
  name: string;
  region: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  context: string;
  localPoints: { title: string; text: string }[];
}

export const cityPages: Record<string, CityPage> = {
  "web-design-nairobi": {
    name: "Nairobi",
    region: "Nairobi County",
    title: "Website Design Nairobi | Business Websites From KES 5,000",
    description: "Website design and development for Nairobi businesses, starter sites from KES 5,000, mobile-first design, M-Pesa integration and WhatsApp-based support.",
    heading: "Website Design for Nairobi Businesses",
    intro: "Nairobi has the country's most competitive business environment, which means a weak online presence gets noticed quickly when a customer compares you to competitors who show up properly in search and look credible on a phone screen.",
    context: "As the commercial hub, Nairobi businesses are more likely to be compared directly against competitors who already have a professional website, a WhatsApp number alone often isn't enough once a customer is deciding between several options in the same estate or industrial area.",
    localPoints: [
      { title: "Mobile-first by default", text: "Most Nairobi customers browse on a phone over mobile data, so pages are built light and fast rather than assuming desktop broadband." },
      { title: "M-Pesa-ready checkout", text: "For shops and service businesses, M-Pesa payment options can be built directly into the site instead of routing every sale through chat." },
      { title: "Realistic turnaround", text: "A starter site for a Nairobi SME typically takes about 1-2 weeks once scope is agreed, not months." },
    ],
  },
  "web-design-mombasa": {
    name: "Mombasa",
    region: "Coast",
    title: "Website Design Mombasa | Websites for Coast Businesses",
    description: "Website design for Mombasa and Coast region businesses, tourism, retail, logistics and service companies. Starter sites from KES 5,000.",
    heading: "Website Design for Mombasa & the Coast",
    intro: "Mombasa's economy spans tourism, shipping and logistics, and retail, businesses here often need a website that works for both local customers and visitors searching from outside the country before they travel.",
    context: "A Mombasa-based tourism, logistics or retail business is frequently found by people who are not yet in the city, a website needs to load reasonably well on an unfamiliar visitor's connection and communicate clearly to someone unfamiliar with the business beforehand.",
    localPoints: [
      { title: "Works for visitors too", text: "Pages are built to load reasonably for visitors on international roaming or hotel Wi-Fi, not only for local connections." },
      { title: "M-Pesa and card options", text: "For tourism or logistics bookings, we can combine M-Pesa with card payment options so both local and international customers can pay comfortably." },
      { title: "Maps and location clarity", text: "Clear location/contact information matters more for a Coast business serving visitors who don't already know the area." },
    ],
  },
  "web-design-kisumu": {
    name: "Kisumu",
    region: "Nyanza",
    title: "Website Design Kisumu | Websites for Nyanza Businesses",
    description: "Website design for Kisumu and Nyanza region businesses, schools and organisations. Mobile-first, M-Pesa-ready, starter sites from KES 5,000.",
    heading: "Website Design for Kisumu Businesses",
    intro: "Kisumu's growing business and education sector means a growing number of SMEs, schools and organisations are moving online for the first time, the goal is a site that's genuinely useful from day one, not an oversized build nobody updates.",
    context: "For a first website, the most common mistake is over-building, a bigger site than the business can maintain. We usually recommend starting with a focused, well-structured small site and expanding it only as the business actually needs more.",
    localPoints: [
      { title: "Built to be maintained", text: "A simple, well-structured site that you can actually keep updated beats an oversized one that goes stale within months." },
      { title: "M-Pesa for local payments", text: "M-Pesa integration is available for shops, schools (fee enquiries) or service businesses that want to collect payments directly." },
      { title: "Starter pricing", text: "Starter projects begin from KES 5,000 for a clearly defined small site, with larger builds quoted on scope." },
    ],
  },
  "web-design-eldoret": {
    name: "Eldoret",
    region: "Rift Valley",
    title: "Website Design Eldoret | Websites for Rift Valley Businesses",
    description: "Website design for Eldoret and Rift Valley businesses, agribusinesses and organisations. Mobile-first, M-Pesa-ready, starter sites from KES 5,000.",
    heading: "Website Design for Eldoret Businesses",
    intro: "Eldoret's business base spans agribusiness, trade and growing retail, a website here often needs to communicate clearly to buyers and partners who are evaluating the business from outside the region.",
    context: "For an agribusiness or trading company, a website frequently does the work of a credibility check for a partner or buyer who hasn't met you in person yet, clear information about what you do and how to reach you matters more than decoration.",
    localPoints: [
      { title: "Clear, credible presentation", text: "Straightforward business information (what you do, who you serve, how to contact you) built to read well on any device." },
      { title: "M-Pesa for local transactions", text: "M-Pesa integration is available where the business needs to take payments or deposits directly through the site." },
      { title: "Starter pricing from KES 5,000", text: "A clearly scoped starter site is the fastest way to get online professionally without overcommitting budget upfront." },
    ],
  },
  "web-design-nakuru": {
    name: "Nakuru",
    region: "Rift Valley",
    title: "Website Design Nakuru | Websites for Nakuru Businesses",
    description: "Website design for Nakuru businesses, schools and organisations. Mobile-first, M-Pesa-ready, starter sites from KES 5,000.",
    heading: "Website Design for Nakuru Businesses",
    intro: "Nakuru's expanding retail, hospitality and education sectors are increasingly competing online, not just locally, a real website helps a Nakuru business show up when someone searches rather than relying on word of mouth alone.",
    context: "As Nakuru grows as a commercial centre, more customers start their search for a business on Google rather than asking around, without a website, that search simply doesn't find you, however good the business is in person.",
    localPoints: [
      { title: "Found on Google, not just locally", text: "Basic technical SEO is built in from the start so the site has a real chance of being found by local search, not only by people who already know you." },
      { title: "M-Pesa-ready", text: "M-Pesa payment options can be built into the site for shops, bookings or service businesses that want to collect payments online." },
      { title: "Starter sites from KES 5,000", text: "A defined, affordable starting point that can grow as the business grows, rather than a large upfront commitment." },
    ],
  },
};
