import portfolioMkucu from "@/assets/portfolio-mkucu.webp";
import portfolioMedlife from "@/assets/portfolio-medlife.webp";
import portfolioAzaniisp from "@/assets/portfolio-azaniisp.webp";
import portfolioKcse from "@/assets/portfolio-kcse.webp";
import portfolioKenyaAdvertsCom from "@/assets/portfolio-kenyaadverts-com.webp";
import portfolioKenyaAdvertsCoke from "@/assets/portfolio-kenyaadverts-coke.webp";
import portfolioOmpath from "@/assets/portfolio-ompathstudy.webp";
import portfolioAnki from "@/assets/portfolio-anki-card-maker.webp";
import portfolioAvantCinema from "@/assets/portfolio-avantcinema.webp";

export const WHATSAPP_NUMBER = "254115475543";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'm interested in your web development services.")}`;
export const WHATSAPP_ORDER_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to order a website. Here are my details:")}`;
export const EMAIL = "hello@kenyaadverts.co.ke";
export const PHONE_DISPLAY = "+254 115 475 543";

// Single Google account with full KenyaAdverts administrator access.
// There is no separate admin password; successful Google authentication for this account is the login.
export const ADMIN_EMAIL = "hydrocephcare@gmail.com";

export type ProjectStatus = "completed" | "coming-soon";

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  tags: string[];
  image: string | null;
  status: ProjectStatus;
}

// Keep this list focused on real projects already represented by repository assets.
// The order intentionally leads with commercial/client-facing work before education
// and organisation projects so the portfolio communicates broader web-development experience.
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "avant-cinema",
    title: "Avant Cinema",
    category: "Streaming & Entertainment",
    description: "A film and TV streaming platform with a Netflix-style browsing experience, featured titles, watch pages and an AI assistant for content discovery.",
    url: "https://www.avantcinematic.com",
    tags: ["Streaming", "Entertainment", "Video Platform", "AI"],
    image: portfolioAvantCinema,
    status: "completed",
  },
  {
    id: "kenyaadverts-com",
    title: "Kenya Adverts Marketplace",
    category: "Marketplace & E-Commerce",
    description: "A classifieds marketplace for buying and selling products and services online, with listings, search and mobile-first browsing.",
    url: "https://www.kenyaadverts.com",
    tags: ["Marketplace", "Classifieds", "M-Pesa", "E-Commerce"],
    image: portfolioKenyaAdvertsCom,
    status: "completed",
  },
  {
    id: "kenyaadverts-coke",
    title: "KenyaAdverts Web Studio",
    category: "Business & Agency",
    description: "The KenyaAdverts web studio website, presenting website design and development services for businesses, organisations and individuals.",
    url: "https://www.kenyaadverts.co.ke",
    tags: ["Business", "Agency", "Web Design", "SEO"],
    image: portfolioKenyaAdvertsCoke,
    status: "completed",
  },
  {
    id: "ompath-study",
    title: "Ompath Study",
    category: "Education & Learning Platform",
    description: "A medical education platform for MBChB students with study notes, MCQs, flashcards, past papers and clinical learning resources.",
    url: "https://ompathstudy.com",
    tags: ["Education", "Medical", "MCQ Bank", "Learning Platform"],
    image: portfolioOmpath,
    status: "completed",
  },
  {
    id: "anki-card-maker",
    title: "Anki Card Maker",
    category: "Software & Education",
    description: "A free Windows app that turns lecture PDFs, slides and notes into Anki flashcards with AI, plus the website where students download it.",
    url: "https://www.ompathstudy.com/anki-card-maker",
    tags: ["Software", "Windows App", "AI", "Education"],
    image: portfolioAnki,
    status: "completed",
  },
  {
    id: "azani-isp",
    title: "Azani ISP Project",
    category: "Education & E-Commerce",
    description: "A project platform combining educational content, product information, ordering and WhatsApp-based customer support.",
    url: "https://azaniispproject.kenyaadverts.co.ke/",
    tags: ["Education", "Landing Page", "E-Commerce", "WhatsApp"],
    image: portfolioAzaniisp,
    status: "completed",
  },
  {
    id: "kcse-azani",
    title: "Azani KCSE Guide",
    category: "Education & Resources",
    description: "A companion resource site for KCSE computer studies candidates, with the question paper, project guides and a blog.",
    url: "https://kcse.azaniispproject.co.ke/",
    tags: ["Education", "KCSE", "Resources"],
    image: portfolioKcse,
    status: "completed",
  },
  {
    id: "mku-cu",
    title: "MKU Christian Union",
    category: "Organisation & Community",
    description: "A community website with events, ministry information, sermon resources, live-stream links and WhatsApp engagement.",
    url: "https://mku-cu-connect.vercel.app/",
    tags: ["Organisation", "Community", "Events", "Live Streaming"],
    image: portfolioMkucu,
    status: "completed",
  },
  {
    id: "medlife-echos",
    title: "Medlife Echo's",
    category: "Education & Publishing",
    description: "A medical education publication with a large library of articles covering medical school subjects and exam preparation.",
    url: "https://medlifeechos.vercel.app/",
    tags: ["Blog", "Medical", "Education", "SEO"],
    image: portfolioMedlife,
    status: "completed",
  },
];

export const projectById = (id: string) => portfolioProjects.find((project) => project.id === id)!;

export const priceTiers = [
  {
    name: "Starter website",
    price: "KES 5,000",
    from: true,
    summary: "A small, clearly defined site that gets you online properly.",
    features: ["Up to about 5 pages", "Designed for phones first", "WhatsApp and contact form", "Basic SEO setup", "Usually 1 to 2 weeks"],
    path: "/affordable-website-design",
  },
  {
    name: "Business website",
    price: "KES 15,000",
    from: true,
    summary: "More pages and content for a company that wins work online.",
    features: ["Services, team and company pages", "M-Pesa or card payments if you need them", "Blog or resources section", "Google Maps and analytics", "Timeline agreed with you"],
    path: "/business-website-design-kenya",
  },
  {
    name: "Shop, platform or web app",
    price: "Custom quote",
    from: false,
    summary: "Online stores, marketplaces, portals and internal systems.",
    features: ["Product catalogue or custom workflow", "Database and user accounts", "Admin dashboard", "M-Pesa and other integrations", "Delivered in agreed stages"],
    path: "/custom-web-application-development-kenya",
  },
];
