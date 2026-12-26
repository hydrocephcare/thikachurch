export interface Faq { q: string; a: string }

export const faqGroups: { category: string; items: Faq[] }[] = [
  {
    category: "Pricing & Process",
    items: [
      {
        q: "How much does a website cost?",
        a: "Starter websites begin from KES 5,000 for a small, clearly defined site of up to about five pages. Business websites start from KES 15,000. Online shops, marketplaces and web applications are quoted individually, based on the pages, integrations and features involved. You get the full price before work starts."
      },
      {
        q: "How long does a project take?",
        a: "A simple starter website typically takes about 1-2 weeks from an agreed scope to launch. E-commerce stores, marketplaces and custom web applications take longer depending on the features involved, we give a realistic timeline once we understand the project."
      },
      {
        q: "What do you need from me to start?",
        a: "At minimum: what the website is for, who it's for, and any existing content (logo, text, images) you already have. If you don't have content ready, we can still start the design and structure while you prepare it."
      },
      {
        q: "Do I need to pay everything upfront?",
        a: "We discuss payment structure per project during scoping, this is usually a deposit to begin work, with the balance due around completion. Exact terms are agreed before work starts, not after."
      },
      {
        q: "Do you work with clients outside Nairobi, or outside Kenya?",
        a: "Yes. We work remotely through WhatsApp, email and online meetings, so your location does not matter."
      }
    ]
  },
  {
    category: "Technical",
    items: [
      {
        q: "Can you integrate M-Pesa payments into my website?",
        a: "Yes. We build M-Pesa-ready payment architecture for e-commerce stores, booking systems and other sites that need to collect payments from Kenyan customers."
      },
      {
        q: "Will my website work well on mobile phones?",
        a: "Yes, every site we build is mobile-first, since most Kenyan visitors browse on a phone. Desktop layouts are a secondary consideration, not the primary one."
      },
      {
        q: "Do you build with WordPress or custom code?",
        a: "We primarily build custom websites with modern frameworks (React, and backend options like Python/Django where a project needs real application logic) rather than WordPress. This gives more control over performance, security and exactly how the site behaves, without plugin bloat."
      },
      {
        q: "Can you work on a website that already exists?",
        a: "Yes, we take on maintenance, redesigns, bug fixes, performance improvements and new features for existing websites, not only new builds from scratch."
      }
    ]
  },
  {
    category: "After Launch",
    items: [
      {
        q: "Who owns the website once it's built?",
        a: "You do. Once a project is complete and paid for, the code, domain and content are yours."
      },
      {
        q: "Do you offer ongoing maintenance?",
        a: "Yes, we offer maintenance for content updates, bug fixes, performance checks and security/dependency updates after launch, as a separate ongoing arrangement if you want one."
      },
      {
        q: "What if I need changes after the site is live?",
        a: "Small changes and fixes can usually be handled quickly. Larger feature additions are scoped and quoted like a new mini-project, the same way the original build was."
      },
      {
        q: "Do you help with hosting and domains?",
        a: "Yes, we can guide you through domain registration and deployment, and advise on hosting that fits the project (for example, we use Vercel for several of our own and client projects)."
      }
    ]
  }
];

const find = (start: string) => faqGroups.flatMap((group) => group.items).find((item) => item.q.startsWith(start))!;

export const homeFaqs = [find("How much does a website cost?"), find("Can you integrate M-Pesa payments into my website?"), find("How long does a project take?"), find("Who owns the website once it's built?"), find("Do you work with clients outside Nairobi, or outside Kenya?")];
