// Content for every service landing page. One entry = one indexable URL.
// Adding an entry here is all that is needed: routing, menus, the sitemap and
// prerendering all read from this list.

export type ServiceGroup = "Websites" | "Selling online" | "Organisations" | "Media" | "Software" | "Improve a site";

export interface ServicePage {
  label: string;
  group: ServiceGroup;
  title: string;
  description: string;
  heading: string;
  intro: string;
  price: string;
  features: string[];
  audience: string[];
  faqs: { q: string; a: string }[];
  /** ids from portfolioProjects */
  projects: string[];
  /** blog slugs */
  guides: string[];
  /** other service slugs */
  related: string[];
}

export const servicePages: Record<string, ServicePage> = {
  "business-website-design-kenya": {
    label: "Business websites",
    group: "Websites",
    title: "Business Website Design in Kenya | From KES 15,000",
    description: "Business website design in Kenya from KES 15,000. Mobile-first pages, WhatsApp and enquiry forms, Google Maps, M-Pesa options and SEO built in.",
    heading: "Business website design in Kenya",
    intro: "A business website should do more than display your logo. It should explain what you offer, build trust, answer common questions and make it easy for a potential customer to contact you.",
    price: "From KES 15,000",
    features: [
      "Mobile-first responsive design",
      "Services, team and company pages",
      "WhatsApp and enquiry forms",
      "Google-friendly technical SEO",
      "Maps, social links and contact tools",
      "Analytics and performance setup"
    ],
    audience: [
      "SMEs and growing companies",
      "Consultants and professionals",
      "Service businesses",
      "Kenyan brands expanding online"
    ],
    faqs: [
      {
        q: "Do I need a business website if I already use WhatsApp Business?",
        a: "WhatsApp is great for conversations, but it can't be found on Google, doesn't show up when someone searches your company name, and doesn't build the same credibility as a proper website. Most of our business website clients keep WhatsApp as their contact channel, the website just gives customers a reason to trust you before they message."
      },
      {
        q: "What makes a Kenyan business website different from a generic template?",
        a: "Mobile-first layout matters more here since most visitors browse on a phone over mobile data, not desktop broadband. We also build in WhatsApp contact buttons by default and keep pages light so they load reasonably on slower connections, rather than assuming fast fibre everywhere."
      },
      {
        q: "Can you build in analytics so I can see how the site performs?",
        a: "Yes, analytics setup (such as Google Analytics) is part of a standard business website build, so you can see traffic and enquiry sources from day one rather than adding it as an afterthought."
      },
      {
        q: "Do you write the page content, or do I need to provide it?",
        a: "Either works. If you have existing copy, we structure and refine it for the web; if you don't, we can draft initial copy based on what you tell us about your business, for you to review and adjust."
      }
    ],
    projects: [
      "kenyaadverts-coke"
    ],
    guides: [
      "professional-business-website",
      "how-much-should-a-small-business-website-really-cost-in-kenya",
      "write-website-copy-that-converts-visitors-into-enquiries"
    ],
    related: [
      "affordable-website-design",
      "landing-page-design-worldwide",
      "website-redesign-worldwide"
    ]
  },
  "affordable-website-design": {
    label: "Starter websites",
    group: "Websites",
    title: "Affordable Website Design in Kenya | From KES 5,000",
    description: "Affordable website design in Kenya from KES 5,000: a mobile-first site of up to about five pages with WhatsApp contact and basic SEO. See what is included.",
    heading: "Affordable website design from KES 5,000",
    intro: "You do not need a huge budget to establish a professional online presence. Starter website projects begin from KES 5,000 for clearly defined small websites. Larger projects are quoted according to pages, design, integrations and functionality.",
    price: "From KES 5,000",
    features: [
      "Professional responsive layout",
      "Core business pages",
      "Contact and WhatsApp CTA",
      "Basic technical SEO",
      "Mobile optimization",
      "Clear project scope before work starts"
    ],
    audience: [
      "Startups with limited launch budgets",
      "Small businesses going online",
      "Personal brands and portfolios",
      "Community organisations and clubs"
    ],
    faqs: [
      {
        q: "What exactly do I get for the KES 5,000 starter price?",
        a: "A clearly-scoped small site, typically a handful of pages (home, about, services/products, contact) with mobile-first design and basic SEO setup. It's intentionally limited in scope so the price stays low; anything beyond that defined scope is quoted separately rather than silently included."
      },
      {
        q: "Will a cheap website look cheap?",
        a: "Not if it's built properly, the starter price limits scope (fewer pages, simpler features), not design quality. The visual design and code quality are the same baseline we use on larger projects."
      }
    ],
    projects: [
      "medlife-echos"
    ],
    guides: [
      "how-much-should-a-small-business-website-really-cost-in-kenya",
      "choosing-a-timeless-domain-name-a-practical-field-guide",
      "choosing-hosting-for-a-kenyan-business-what-really-matters"
    ],
    related: [
      "business-website-design-kenya",
      "portfolio-website-design-worldwide",
      "landing-page-design-worldwide"
    ]
  },
  "ecommerce-website-design-kenya": {
    label: "Online shops",
    group: "Selling online",
    title: "E-Commerce Website Design in Kenya | M-Pesa Online Shops",
    description: "E-commerce website design in Kenya with product catalogue, cart, M-Pesa checkout, order management and stock tracking. Built for shoppers on phones.",
    heading: "E-commerce website design in Kenya",
    intro: "Sell products or services online with a storefront designed around the way Kenyan customers actually shop. We can build simple catalogues or larger stores with orders, payments and administration.",
    price: "Quoted on scope",
    features: [
      "Product catalogue and categories",
      "Cart and checkout flows",
      "M-Pesa/payment integration options",
      "Order management and notifications",
      "Mobile-first product pages",
      "Product SEO and structured data"
    ],
    audience: [
      "Retailers and product brands",
      "Fashion and beauty businesses",
      "Electronics and specialty shops",
      "Businesses moving from WhatsApp-only sales"
    ],
    faqs: [
      {
        q: "Can customers pay with M-Pesa directly on the site?",
        a: "Yes, we build M-Pesa STK Push or Paybill-based checkout so customers pay from their phone without leaving the site, instead of sending money separately and screenshotting proof of payment."
      },
      {
        q: "I currently sell through Instagram/WhatsApp. Is it worth moving to a store?",
        a: "It depends on order volume. If you're manually tracking orders in chat threads, a store with real order management, stock tracking and automatic notifications usually pays for itself once you're past a handful of orders a week, below that, WhatsApp alone may still be fine."
      },
      {
        q: "Can I manage stock and orders myself after launch?",
        a: "Yes, every store we build includes an admin area for updating products, tracking stock and viewing orders, so you're not dependent on us for day-to-day changes."
      },
      {
        q: "What payment methods can an international store support?",
        a: "This depends on your market, card payments (via providers like Stripe or Paystack), M-Pesa for Kenyan customers, or a mix, depending on where your buyers actually are. We scope the right combination rather than assuming one payment method fits every market."
      },
      {
        q: "Do you handle shipping and delivery logistics?",
        a: "We build the website's side of it, delivery options, shipping cost display, order status, but the actual courier/logistics relationship is yours to arrange; we integrate with whatever delivery process you already use or plan to use."
      }
    ],
    projects: [
      "kenyaadverts-com",
      "azani-isp"
    ],
    guides: [
      "m-pesa-integration-options-for-kenyan-ecommerce-sites",
      "paybill-vs-till-number-which-is-best-for-your-kenyan-online-store",
      "from-instagram-sales-to-a-full-online-store-what-really-changes"
    ],
    related: [
      "marketplace-website-development-kenya",
      "custom-web-application-development-kenya",
      "landing-page-design-worldwide"
    ]
  },
  "marketplace-website-development-kenya": {
    label: "Marketplaces and classifieds",
    group: "Selling online",
    title: "Marketplace Website Development in Kenya | Classifieds",
    description: "Marketplace and classifieds website development in Kenya with listings, search, categories, seller profiles, enquiries and scalable database-backed features.",
    heading: "Marketplace and classifieds websites",
    intro: "Build a marketplace where buyers can discover listings and sellers can manage their products or services. We can design the search, listing, seller and enquiry workflows around your niche.",
    price: "Quoted on scope",
    features: [
      "Seller profiles and listings",
      "Search and category filters",
      "Listing images and details",
      "Enquiry and contact workflows",
      "Admin moderation tools",
      "Optional payments and featured listings"
    ],
    audience: [
      "General classifieds",
      "Property and rental marketplaces",
      "Jobs and services platforms",
      "Niche buying and selling communities"
    ],
    faqs: [
      {
        q: "Have you actually built a marketplace before, or is this theoretical?",
        a: "Yes, Kenya Adverts Marketplace, one of our own live projects, is a classifieds marketplace with listings, search and mobile-first browsing. You can see it in our portfolio rather than taking our word for it."
      },
      {
        q: "How do you handle fake or spam listings?",
        a: "Admin moderation tools are a standard part of a marketplace build, new or flagged listings can require approval before going live, and sellers/listings can be suspended, rather than everything publishing instantly with no review."
      },
      {
        q: "What's the hardest part of building a marketplace, realistically?",
        a: "Usually not the listing/search UI itself, it's getting both sides of the marketplace (buyers and sellers) active at the same time, which is a business/marketing challenge more than a technical one. We can build a solid platform, but a marketplace with no sellers or no buyers is a chicken-and-egg problem no code solves on its own."
      },
      {
        q: "Can sellers pay for featured or premium listings?",
        a: "Yes, optional paid listings and featured placement is a common monetization model we can build in, with payment handled per your target market (card, M-Pesa, or both)."
      }
    ],
    projects: [
      "kenyaadverts-com"
    ],
    guides: [
      "multivendor-marketplace-moderation-trust-hard-parts",
      "essential-prep-checklist-before-your-first-marketplace-seller-joins",
      "m-pesa-integration-options-for-kenyan-ecommerce-sites"
    ],
    related: [
      "ecommerce-website-design-kenya",
      "custom-web-application-development-kenya",
      "web-design-for-startups"
    ]
  },
  "school-website-design-kenya": {
    label: "Schools and education",
    group: "Organisations",
    title: "School Website Design in Kenya | Education Platforms",
    description: "School and education website design in Kenya with admissions information, programmes, news, resources, events, contact tools and mobile-first layouts.",
    heading: "School website design in Kenya",
    intro: "Parents, students and staff should be able to find the information they need quickly. We build education websites around programmes, admissions, school news, resources, contacts and clear navigation.",
    price: "Quoted on scope",
    features: [
      "Admissions and programme pages",
      "School news and announcements",
      "Events and calendar sections",
      "Resources and downloads",
      "Enquiry and contact forms",
      "SEO-friendly education content"
    ],
    audience: [
      "Primary and secondary schools",
      "Colleges and training centres",
      "Tutors and education brands",
      "Student communities and resource hubs"
    ],
    faqs: [
      {
        q: "Can parents download forms or documents from the site?",
        a: "Yes, a resources/downloads section for admission forms, fee structures and circulars is a standard part of a school site build, so parents don't need to call the office for basic paperwork."
      },
      {
        q: "Do you have experience with education platforms specifically?",
        a: "Yes, Ompath Study, our medical education platform, and Azani KCSE Guide, a study resource site, are both live projects in our portfolio built for education audiences specifically."
      },
      {
        q: "Can the site later grow into a student/parent portal with logins?",
        a: "Yes, we can start with a public-facing informational site and add authenticated areas (grades, announcements, resources) later as a phase two, rather than needing to build everything at once."
      },
      {
        q: "Do you have real examples of education sites you've built?",
        a: "Yes, Ompath Study (a medical education platform with study notes, MCQs and flashcards) and Azani KCSE Guide (study materials and guides) are both live projects in our portfolio."
      }
    ],
    projects: [
      "ompath-study",
      "kcse-azani"
    ],
    guides: [
      "beyond-admissions-how-kenyan-schools-can-maximise-their-websites",
      "beyond-the-public-site-what-a-school-management-portal-really-delivers",
      "school-education-websites"
    ],
    related: [
      "church-website-design-kenya",
      "custom-web-application-development-kenya",
      "video-streaming-website-kenya"
    ]
  },
  "blog-website-design-kenya": {
    label: "Blogs and publishing",
    group: "Media",
    title: "Blog Website Design in Kenya | SEO-Ready Publishing Sites",
    description: "SEO-friendly blog website design in Kenya for publishers, professionals, news creators and brands. Categories, article pages, search, authors and social sharing.",
    heading: "Blog and publishing website design",
    intro: "A serious blog needs more than a list of posts. We build publishing sites with clear categories, fast article pages, readable layouts, metadata, internal linking and structures that can grow with your content library.",
    price: "Quoted on scope",
    features: [
      "Fast article and category pages",
      "SEO titles and descriptions",
      "Author and publication information",
      "Search and related-content sections",
      "Social sharing and newsletter-ready layouts",
      "XML sitemap and crawl-friendly structure"
    ],
    audience: [
      "Personal and professional bloggers",
      "Business content teams",
      "Education publishers",
      "Media and niche publications"
    ],
    faqs: [
      {
        q: "Will my blog actually rank on Google, or is that up to content?",
        a: "Both matter. We handle the technical side, clean URLs, metadata, sitemap, internal linking, page speed, so nothing on the build holds you back. Ranking for specific keywords still depends on writing genuinely useful content, which is on the content side, not something a template alone solves."
      },
      {
        q: "Can you migrate an existing blog (WordPress or otherwise)?",
        a: "Yes, we can rebuild a blog with its existing content and set up proper redirects from old URLs so you don't lose existing search rankings in the move."
      },
      {
        q: "Do you have an example of a content-heavy site you've built?",
        a: "Yes, Medlife Echo's, a medical education publication with a large article library covering medical school subjects, is a live project in our portfolio built around exactly this kind of content architecture."
      },
      {
        q: "How do you keep a large article library organized as it grows?",
        a: "Category and topic-hub structures set up from the start, rather than a flat list of posts that becomes unmanageable at scale, this also helps internal linking and SEO as the library grows."
      }
    ],
    projects: [
      "medlife-echos"
    ],
    guides: [
      "website-content-strategy",
      "internal-linking-the-free-seo-upgrade-small-sites-often-miss",
      "website-seo-basics"
    ],
    related: [
      "news-website-development-kenya",
      "seo-website-development",
      "portfolio-website-design-worldwide"
    ]
  },
  "news-website-development-kenya": {
    label: "News websites",
    group: "Media",
    title: "News Website Development in Kenya | Media Websites",
    description: "News and media website development in Kenya with categories, article pages, search, author information, responsive layouts and scalable publishing structures.",
    heading: "News and media website development",
    intro: "News websites need strong information architecture because readers may arrive from Google, social media, direct links or a breaking-news search. We design publishing systems that keep stories easy to find and read.",
    price: "Quoted on scope",
    features: [
      "News categories and topic pages",
      "Article and author pages",
      "Search and related stories",
      "Mobile-first reading experience",
      "SEO metadata and canonical URLs",
      "Video and image publishing support"
    ],
    audience: [
      "Digital news publications",
      "County and community media",
      "Industry publications",
      "Independent journalists and media teams"
    ],
    faqs: [
      {
        q: "Can the site handle breaking news traffic spikes?",
        a: "That depends on hosting choice as much as the codebase, we build on modern hosting (such as Cloudflare) designed to handle sudden traffic increases, rather than a single shared server that falls over under load."
      },
      {
        q: "Do you build a content management system so non-technical staff can publish?",
        a: "Yes, a news site needs editors publishing daily without a developer involved, so we build around a proper CMS/admin workflow rather than hand-coding every article."
      }
    ],
    projects: [
      "medlife-echos"
    ],
    guides: [
      "core-web-vitals-made-simple-boost-your-sites-speed",
      "speedy-sites-on-budget-phones-practical-tips-for-fast-loading",
      "website-content-strategy"
    ],
    related: [
      "blog-website-design-kenya",
      "video-streaming-website-kenya",
      "seo-website-development"
    ]
  },
  "video-streaming-website-kenya": {
    label: "Video streaming",
    group: "Media",
    title: "Video Streaming Website Development in Kenya",
    description: "Video streaming website development in Kenya for creators, schools, churches and media brands. Searchable libraries, channels, memberships and paid access.",
    heading: "Video streaming website development",
    intro: "Create a branded video platform instead of sending every visitor to a social network. A custom video site can organise channels, programmes, courses, episodes and premium content around your audience.",
    price: "Quoted on scope",
    features: [
      "Video library and categories",
      "Creator/channel pages",
      "Searchable video content",
      "Embedded or hosted video architecture",
      "Membership and access-control options",
      "Video SEO and structured data"
    ],
    audience: [
      "Video creators and publishers",
      "Education and training platforms",
      "Churches and organisations",
      "Media and entertainment brands"
    ],
    faqs: [
      {
        q: "Do you host the video files yourselves?",
        a: "Usually not directly, serving video at scale needs dedicated infrastructure (CDN, transcoding), so we typically architect the site around a video hosting service (e.g. Mux, Cloudflare Stream, YouTube/Vimeo embeds) behind your own branded interface, rather than self-hosting raw video files."
      },
      {
        q: "Can this restrict content to paying members only?",
        a: "Yes, membership and access-control is one of the features we scope in, so free and paid content can be separated with real authentication, not just a hidden page URL."
      }
    ],
    projects: [
      "avant-cinema"
    ],
    guides: [
      "add-video-streaming-to-your-site-without-building-a-netflix",
      "technical-essentials-for-building-a-membership-or-subscription-site",
      "speedy-sites-on-budget-phones-practical-tips-for-fast-loading"
    ],
    related: [
      "netflix-like-streaming-platform",
      "youtube-like-website-development",
      "custom-web-application-development-kenya"
    ]
  },
  "youtube-like-website-development": {
    label: "Video sharing platforms",
    group: "Media",
    title: "YouTube-Like Website Development in Kenya",
    description: "Build a YouTube-like video platform in Kenya with channels, uploads, search, categories, user profiles, comments, playlists and scalable video architecture.",
    heading: "YouTube-like video sharing platforms",
    intro: "If your idea needs channels, creators, uploads, search and video discovery, we can design the web application around those workflows. The exact architecture depends on video volume, storage, transcoding and access requirements.",
    price: "Quoted on scope",
    features: [
      "User and creator profiles",
      "Channels and playlists",
      "Video upload workflows",
      "Search, categories and discovery",
      "Comments and engagement options",
      "Cloud storage/CDN integration planning"
    ],
    audience: [
      "Creator communities",
      "Niche video platforms",
      "Education video networks",
      "Corporate or organisation media libraries"
    ],
    faqs: [
      {
        q: "Is building a full YouTube clone realistic for a small budget?",
        a: "A literal YouTube-scale platform (unlimited uploads, global CDN, recommendation algorithms) is a multi-year engineering effort, not a website project. What's realistic at a project scale is a focused version for a specific community or niche, with curated uploads rather than open public upload at unlimited scale, we'd scope the real requirement with you before quoting."
      },
      {
        q: "Who uploads videos, us, admins, or any user?",
        a: "This depends entirely on your use case, and it's the first thing we'd clarify: an open-upload platform needs moderation tooling that a curated, admin-only-upload platform doesn't."
      }
    ],
    projects: [
      "avant-cinema"
    ],
    guides: [
      "add-video-streaming-to-your-site-without-building-a-netflix",
      "multivendor-marketplace-moderation-trust-hard-parts",
      "custom-web-applications"
    ],
    related: [
      "video-streaming-website-kenya",
      "netflix-like-streaming-platform",
      "custom-web-application-development-kenya"
    ]
  },
  "netflix-like-streaming-platform": {
    label: "Subscription streaming",
    group: "Media",
    title: "Netflix-Like Streaming Platform Development in Kenya",
    description: "Netflix-like OTT and streaming platform development in Kenya with content libraries, subscriptions, profiles, access control and responsive video experiences.",
    heading: "Netflix-style streaming platforms",
    intro: "A Netflix-style platform is a product, not a simple website. We can help scope the catalogue, user accounts, subscriptions, content protection, video delivery and administration needed for your streaming service.",
    price: "Quoted on scope",
    features: [
      "Content catalogue and collections",
      "Profiles and user accounts",
      "Subscription/access models",
      "Watch pages and responsive playback",
      "Admin content management",
      "Video delivery and CDN architecture"
    ],
    audience: [
      "Film and entertainment brands",
      "Education and training providers",
      "Faith-based media libraries",
      "Niche subscription video services"
    ],
    faqs: [
      {
        q: "How does subscription billing work for a Kenyan audience?",
        a: "We'd design around M-Pesa for recurring or one-time payments where that fits your audience, alongside or instead of card-based billing, since relying on card-only subscriptions excludes a large share of Kenyan users."
      },
      {
        q: "Where is video content actually stored and delivered from?",
        a: "We'd architect this around a dedicated video delivery service rather than storing raw video on a standard web server, that's the only way to get reliable playback and reasonable cost at any real scale."
      }
    ],
    projects: [
      "avant-cinema"
    ],
    guides: [
      "technical-essentials-for-building-a-membership-or-subscription-site",
      "add-video-streaming-to-your-site-without-building-a-netflix",
      "m-pesa-integration-options-for-kenyan-ecommerce-sites"
    ],
    related: [
      "video-streaming-website-kenya",
      "youtube-like-website-development",
      "custom-web-application-development-kenya"
    ]
  },
  "custom-web-application-development-kenya": {
    label: "Custom web applications",
    group: "Software",
    title: "Custom Web Application Development in Kenya",
    description: "Custom web application development in Kenya for dashboards, portals, management systems, workflows, databases and API integrations.",
    heading: "Custom web application development in Kenya",
    intro: "When a normal website is not enough, a web application can put your workflow into software. We build database-backed systems around the users, permissions, forms, reports and integrations your project requires.",
    price: "Quoted on scope",
    features: [
      "Custom dashboards and roles",
      "Database-backed workflows",
      "Forms, approvals and reports",
      "Authentication and permissions",
      "API and third-party integrations",
      "Supabase and modern web-stack options"
    ],
    audience: [
      "Internal business systems",
      "Customer portals",
      "Management and booking systems",
      "Education and membership platforms"
    ],
    faqs: [
      {
        q: "How is a web application different from a website, in practice?",
        a: "A website mainly presents information; a web application has logins, roles, and data that changes based on who's using it, think a booking system, an admin dashboard, or a members' portal, rather than a page of static content."
      },
      {
        q: "What does a typical custom web app project need from me upfront?",
        a: "A clear description of the workflow it needs to replace or support, who uses it, what they need to do, and what decisions or data drive it. We turn that into a scoped plan; you don't need technical specs, just a clear picture of the problem."
      },
      {
        q: "We're currently running this process in a spreadsheet. Is that a sign we need a web app?",
        a: "Often, yes, once a spreadsheet is being edited by multiple people, needs permission controls, or has become the de facto system of record for a process, a proper database-backed application usually removes the errors and version-conflict problems that come with shared spreadsheets."
      },
      {
        q: "Can you integrate with tools we already use?",
        a: "Generally yes, where those tools expose an API, we've built integrations spanning Supabase, Firebase and various third-party services. Tell us what you're already using and we'll confirm feasibility before quoting."
      }
    ],
    projects: ["ompath-study", "avant-cinema", "anki-card-maker"],
    guides: [
      "custom-web-applications",
      "what-a-custom-dashboard-replaces-in-a-growing-business",
      "booking-appointment-systems-what-small-service-businesses-really-need"
    ],
    related: [
      "react-web-development",
      "python-web-development",
      "marketplace-website-development-kenya"
    ]
  },
  "python-web-development": {
    label: "Python and Django",
    group: "Software",
    title: "Python Web Development in Kenya | Django and FastAPI",
    description: "Python web development in Kenya using Django and FastAPI for business systems, APIs, dashboards and automation. Scoped to your requirements.",
    heading: "Python web development",
    intro: "Python is a strong choice for data-heavy systems, APIs, automation and custom web applications. We can use Python frameworks such as Django or FastAPI when they fit the project, while keeping the frontend focused on a fast user experience.",
    price: "Quoted on scope",
    features: [
      "Django and Python application architecture",
      "REST APIs and integrations",
      "Database-backed business systems",
      "Authentication and permissions",
      "Admin dashboards and reporting",
      "Deployment and maintenance planning"
    ],
    audience: [
      "Businesses needing custom software",
      "Startups and SaaS products",
      "Data-driven web applications",
      "Teams automating manual workflows"
    ],
    faqs: [
      {
        q: "When would you recommend Python/Django over a JavaScript-only stack?",
        a: "When the project is genuinely data- or logic-heavy, complex business rules, data processing, scientific/numeric work, or needing Python's library ecosystem. For a typical business website or straightforward web app, a JavaScript/React stack is usually faster to build and deploy; we recommend the stack that fits the actual requirement, not the one that's trendiest."
      },
      {
        q: "Do you provide the Django admin panel, or a custom-built one?",
        a: "Either, depending on need, Django's built-in admin is excellent for internal/operational use, while a public-facing dashboard usually gets a custom-built interface matching your site's design instead."
      }
    ],
    projects: ["anki-card-maker"],
    guides: [
      "custom-web-applications",
      "what-a-custom-dashboard-replaces-in-a-growing-business",
      "a-realistic-look-at-ai-chatbots-on-small-business-websites"
    ],
    related: [
      "custom-web-application-development-kenya",
      "react-web-development",
      "web-design-for-startups"
    ]
  },
  "react-web-development": {
    label: "React development",
    group: "Software",
    title: "React Web Development in Kenya | Modern Frontends",
    description: "React web development in Kenya for fast websites, dashboards, portals and web applications, written in TypeScript and built to be maintained.",
    heading: "React web development",
    intro: "React is useful when a project needs reusable interface components, interactive workflows and a maintainable frontend. We use it where it provides a practical benefit rather than adding complexity for a simple brochure site.",
    price: "Quoted on scope",
    features: [
      "Reusable component systems",
      "Responsive layouts",
      "Interactive dashboards",
      "API-driven interfaces",
      "Accessible UI patterns",
      "Performance-conscious frontend architecture"
    ],
    audience: [
      "Business applications",
      "Dashboards and portals",
      "Interactive product websites",
      "Startups and SaaS teams"
    ],
    faqs: [
      {
        q: "Is React overkill for a simple business website?",
        a: "Often, a little, but it's also what this site and most of our other projects are built in, because it keeps the component library consistent across our work and scales cleanly if a simple site later grows features. For a genuinely one-page static site, something lighter can make sense; we'll tell you honestly if React isn't the right fit."
      },
      {
        q: "Do you use TypeScript?",
        a: "Yes, on most projects, it catches a real class of bugs before they reach production and makes a codebase easier to maintain, which matters once a project is more than a few pages."
      }
    ],
    projects: [
      "ompath-study"
    ],
    guides: [
      "progressive-web-apps-a-lighter-alternative-to-native-mobile-apps",
      "headless-commerce-explained-simply-when-its-worth-it-and-when-its-overkill",
      "core-web-vitals-made-simple-boost-your-sites-speed"
    ],
    related: [
      "custom-web-application-development-kenya",
      "python-web-development",
      "wordpress-alternative-custom-websites"
    ]
  },
  "wordpress-alternative-custom-websites": {
    label: "WordPress or custom?",
    group: "Software",
    title: "Custom Website vs WordPress | Which Should You Choose?",
    description: "When is WordPress the right choice, and when is a custom website better? An honest comparison of cost, speed, security and upkeep from Kenyan developers.",
    heading: "Custom website or WordPress?",
    intro: "WordPress is useful for many sites, but it is not the only way to build a website. A custom stack can make sense when you need a specific workflow, application logic, performance target or design system.",
    price: "From KES 5,000",
    features: [
      "Custom user experience",
      "Purpose-built functionality",
      "Modern component architecture",
      "Flexible integrations",
      "Reduced dependency on unnecessary plugins",
      "Development around your exact requirements"
    ],
    audience: [
      "Businesses with unique workflows",
      "Web applications",
      "High-interaction websites",
      "Teams wanting a tailored technical foundation"
    ],
    faqs: [
      {
        q: "Is WordPress actually bad, or is this just a sales pitch against it?",
        a: "WordPress is genuinely fine for many sites, content-heavy blogs with a non-technical editor, for instance. Where it tends to struggle is heavy plugin stacking, security maintenance overhead, and performance once a site needs custom logic beyond what plugins provide. We'll say directly if WordPress suits your project better than a custom build."
      },
      {
        q: "Is a custom-built site harder to update later without a developer?",
        a: "For content changes, no, we build in an admin/CMS layer so non-technical updates (text, images, blog posts) don't need a developer. For structural changes (new page types, new features), yes, that typically needs developer involvement, same as a heavily customized WordPress site would."
      }
    ],
    projects: [],
    guides: [
      "wordpress-vs-custom-built-websites-an-honest-comparison",
      "how-to-choose-website-developer",
      "website-security-basics"
    ],
    related: [
      "business-website-design-kenya",
      "website-redesign-worldwide",
      "react-web-development"
    ]
  },
  "seo-website-development": {
    label: "SEO-ready websites",
    group: "Improve a site",
    title: "SEO Website Development in Kenya | Technical SEO Built In",
    description: "SEO website development in Kenya. Fast pages, clean structure, correct canonicals, sitemaps and structured data built in, so Google can read every page.",
    heading: "SEO-ready website development",
    intro: "SEO works best when it is considered during development rather than added as an afterthought. We build pages with crawlable structures, useful metadata, clear content hierarchy, internal links and performance in mind.",
    price: "Quoted on scope",
    features: [
      "Unique page titles and descriptions",
      "Canonical URLs",
      "XML sitemap",
      "Structured data where appropriate",
      "Internal linking",
      "Mobile and performance foundations"
    ],
    audience: [
      "Businesses competing in search",
      "Publishers and blogs",
      "E-commerce stores",
      "Service companies targeting multiple markets"
    ],
    faqs: [
      {
        q: "Can you guarantee a #1 Google ranking?",
        a: "No, and be wary of anyone who does, no one controls Google's algorithm. What we can guarantee is a technically sound foundation (clean URLs, correct canonical tags, structured data, fast loading, proper sitemap) so nothing on the build side holds your rankings back; actual ranking position also depends on content quality, competition and ongoing work."
      },
      {
        q: "Do you handle SEO content writing too, or just the technical setup?",
        a: "Our core work is the technical foundation. We can advise on content structure and keyword targeting, but ongoing content production (blog articles, landing pages) is typically a separate, continuing arrangement rather than part of a one-off build."
      }
    ],
    projects: [],
    guides: [
      "website-seo-basics",
      "why-your-website-needs-google-search-console-not-just-analytics",
      "internal-linking-the-free-seo-upgrade-small-sites-often-miss"
    ],
    related: [
      "website-redesign-worldwide",
      "blog-website-design-kenya",
      "website-maintenance-support-worldwide"
    ]
  },
  "website-redesign-worldwide": {
    label: "Website redesign",
    group: "Improve a site",
    title: "Website Redesign Services in Kenya | KenyaAdverts",
    description: "Website redesign in Kenya that keeps your Google rankings. We fix mobile layout, speed, structure and messaging, and redirect every old URL to its new home.",
    heading: "Website redesign services",
    intro: "A redesign should solve real problems, not simply change colours. We review your content, user journeys, mobile experience, SEO structure and performance before rebuilding the pages that matter.",
    price: "Quoted on scope",
    features: [
      "Modern responsive UI",
      "Content and navigation restructuring",
      "SEO-preserving redirects",
      "Performance improvements",
      "Conversion-focused CTAs",
      "Accessibility and mobile improvements"
    ],
    audience: [
      "Outdated business websites",
      "Slow websites",
      "Businesses changing their brand",
      "Sites that have grown beyond their original structure"
    ],
    faqs: [
      {
        q: "Will a redesign hurt my existing Google rankings?",
        a: "It can, if done carelessly, changing URLs without redirects is the most common cause of a redesign tanking rankings. We set up proper redirects from old URLs to new ones as a standard part of any redesign, specifically to prevent that."
      },
      {
        q: "How do you decide what to keep vs. change in a redesign?",
        a: "We start by reviewing what's actually working, traffic sources, which pages get visits, what content is outdated, rather than redesigning everything on instinct. Content and structure that's genuinely performing gets kept or improved, not discarded for the sake of change."
      }
    ],
    projects: [],
    guides: [
      "how-to-redesign-your-site-without-losing-google-rankings",
      "why-redesigns-fail-and-the-audit-that-saves-them",
      "website-redesign-checklist"
    ],
    related: [
      "seo-website-development",
      "website-maintenance-support-worldwide",
      "business-website-design-kenya"
    ]
  },
  "website-maintenance-support-worldwide": {
    label: "Website maintenance",
    group: "Improve a site",
    title: "Website Maintenance and Support in Kenya | KenyaAdverts",
    description: "Website maintenance and support in Kenya: content updates, bug fixes, security updates, backups and speed checks, including for sites we did not build.",
    heading: "Website maintenance and support",
    intro: "Launching a website is the beginning, not the end. We can help keep sites updated, improve performance, fix issues and add new features as the business grows.",
    price: "Quoted on scope",
    features: [
      "Content and layout updates",
      "Bug fixes and improvements",
      "Performance reviews",
      "Security and dependency checks",
      "SEO and metadata improvements",
      "New pages and features"
    ],
    audience: [
      "Businesses without an in-house developer",
      "Growing websites",
      "E-commerce stores",
      "Organisations with ongoing content needs"
    ],
    faqs: [
      {
        q: "Do you only maintain sites you built, or can you take over an existing one?",
        a: "We can take over maintenance of a site we didn't originally build, we'd first review the existing codebase to understand its structure before taking on ongoing work, since maintenance quality depends on actually understanding what's there."
      },
      {
        q: "What does maintenance actually involve month to month?",
        a: "Typically: dependency and security updates, monitoring for broken links or errors, small content changes, and performance checks. The specific scope is agreed per arrangement, some clients want hands-off monitoring, others want regular proactive improvements."
      }
    ],
    projects: [],
    guides: [
      "a-practical-guide-to-website-backups-that-actually-get-tested",
      "website-security-basics-every-small-business-owner-should-know",
      "monthly-analytics-every-small-business-owner-must-track"
    ],
    related: [
      "website-redesign-worldwide",
      "seo-website-development",
      "business-website-design-kenya"
    ]
  },
  "landing-page-design-worldwide": {
    label: "Landing pages",
    group: "Websites",
    title: "Landing Page Design in Kenya | One Page, One Goal",
    description: "Landing page design for product launches, campaigns and bookings. One focused, fast page with forms and tracking, from KES 5,000.",
    heading: "Landing page design",
    intro: "A good landing page removes distractions and guides visitors toward one action. We design campaign pages for enquiries, bookings, product launches, lead generation and focused offers.",
    price: "From KES 5,000",
    features: [
      "Focused messaging",
      "Responsive design",
      "Strong calls to action",
      "Lead forms and tracking",
      "Fast loading media",
      "SEO and social sharing metadata"
    ],
    audience: [
      "Startups launching products",
      "Service businesses",
      "Marketing campaigns",
      "Freelancers and personal brands"
    ],
    faqs: [
      {
        q: "How is a landing page different from a normal website page?",
        a: "A landing page is built around a single goal (sign up, book, buy, enquire) with distractions deliberately removed, no full navigation menu pulling visitors away, no competing calls to action. A normal website page is part of a broader site structure with multiple paths; a landing page intentionally has one."
      },
      {
        q: "Can you connect the landing page to ad campaigns (Facebook/Google Ads)?",
        a: "Yes, we can set up tracking pixels and conversion events so you can measure actual campaign performance, not just page visits."
      }
    ],
    projects: [
      "azani-isp"
    ],
    guides: [
      "when-a-landing-page-beats-a-full-site-for-a-new-product-launch",
      "write-website-copy-that-converts-visitors-into-enquiries",
      "how-to-build-trust-online-without-a-physical-shopfront"
    ],
    related: [
      "affordable-website-design",
      "web-design-for-startups",
      "business-website-design-kenya"
    ]
  },
  "portfolio-website-design-worldwide": {
    label: "Portfolio websites",
    group: "Websites",
    title: "Portfolio Website Design in Kenya | Personal Websites",
    description: "Portfolio websites for designers, developers, photographers, consultants and creatives in Kenya. Show your best work properly, from KES 5,000.",
    heading: "Portfolio website design",
    intro: "Your portfolio should make your best work easy to understand. We create personal websites with case studies, services, project galleries, contact paths and a visual system that fits your brand.",
    price: "From KES 5,000",
    features: [
      "Project and case study pages",
      "Responsive galleries",
      "About and services sections",
      "Contact and booking CTAs",
      "SEO-ready project URLs",
      "Social and professional profile links"
    ],
    audience: [
      "Developers and designers",
      "Photographers and creatives",
      "Consultants and freelancers",
      "Professionals building a personal brand"
    ],
    faqs: [
      {
        q: "How many projects should I include in a portfolio?",
        a: "Fewer, well-presented projects beat a long list of thin entries, we usually recommend 4-8 strong pieces with real context (the problem, your role, the outcome) over a large gallery with no explanation."
      },
      {
        q: "Can the portfolio double as a resume/CV?",
        a: "Yes, we can include a downloadable CV, skills summary and work history alongside the project showcase, so the site works for both casual visitors and recruiters doing a deeper review."
      }
    ],
    projects: [],
    guides: [
      "how-a-killer-portfolio-site-turns-freelancers-into-hired-talent",
      "choosing-a-timeless-domain-name-a-practical-field-guide",
      "website-content-strategy"
    ],
    related: [
      "affordable-website-design",
      "landing-page-design-worldwide",
      "blog-website-design-kenya"
    ]
  },
  "web-design-for-startups": {
    label: "Startup websites",
    group: "Websites",
    title: "Web Design for Startups in Kenya | MVP Websites",
    description: "Website design for startups in Kenya. Launch a focused site quickly from KES 5,000, then grow it into accounts, dashboards and payments later.",
    heading: "Website design for startups",
    intro: "Startups need to communicate the product quickly while leaving room for the business model to evolve. We can begin with a focused marketing site and expand into accounts, dashboards and product features later.",
    price: "From KES 5,000",
    features: [
      "Clear value proposition",
      "Product and feature pages",
      "Lead capture",
      "Analytics-ready setup",
      "Fast responsive frontend",
      "Scalable path to a web application"
    ],
    audience: [
      "Early-stage startups",
      "MVP teams",
      "New online businesses",
      "Founders validating an idea"
    ],
    faqs: [
      {
        q: "We're pre-revenue and need to move fast. Can you work with a tight timeline?",
        a: "Yes, a focused marketing/landing site for validation can usually be scoped and built quickly once requirements are clear; a full product (accounts, dashboards, payments) naturally takes longer, and we'll be upfront about realistic timing for each."
      },
      {
        q: "Can the site grow into a full product later without a rebuild?",
        a: "If we architect it with that in mind from the start, yes, starting with a simple marketing site built on a scalable foundation (rather than a throwaway template) means later adding accounts or a dashboard extends the existing codebase instead of replacing it."
      }
    ],
    projects: [],
    guides: [
      "when-a-landing-page-beats-a-full-site-for-a-new-product-launch",
      "progressive-web-apps-a-lighter-alternative-to-native-mobile-apps",
      "global-web-design-guide-2026"
    ],
    related: [
      "landing-page-design-worldwide",
      "custom-web-application-development-kenya",
      "affordable-website-design"
    ]
  },
  "website-design-worldwide": {
    label: "Clients outside Kenya",
    group: "Websites",
    title: "Website Design for Clients Outside Kenya | KenyaAdverts",
    description: "Website design for businesses and organisations outside Kenya. We work remotely by WhatsApp, email and video call, with projects starting from KES 5,000.",
    heading: "Website design for clients outside Kenya",
    intro: "A modern website should be clear, fast, mobile-friendly and built around your customers. KenyaAdverts designs websites for businesses and organisations in Kenya and beyond, with starter projects from KES 5,000 and larger builds priced around scope.",
    price: "From KES 5,000",
    features: [
      "Responsive mobile-first design",
      "Custom pages and business content",
      "SEO-ready metadata and structure",
      "WhatsApp, forms and contact tools",
      "Performance-focused frontend",
      "Deployment and domain guidance"
    ],
    audience: [
      "Small businesses and startups",
      "Freelancers and professionals",
      "Organisations and community groups",
      "International businesses launching online"
    ],
    faqs: [
      {
        q: "Do you work with clients outside Kenya?",
        a: "Yes, project discussions, design reviews and delivery happen remotely over WhatsApp, email or video call, so location isn't a barrier. Kenyan M-Pesa integration is an option, not a requirement, for non-Kenyan clients."
      },
      {
        q: "What time zone do you work in, and how do we communicate during the project?",
        a: "We operate on East Africa Time (UTC+3). Most project communication happens asynchronously over WhatsApp or email, with calls scheduled when needed rather than assumed as the default."
      }
    ],
    projects: [],
    guides: [
      "global-audience-websites",
      "global-web-design-guide-2026",
      "how-to-choose-website-developer"
    ],
    related: [
      "business-website-design-kenya",
      "ecommerce-website-design-kenya",
      "custom-web-application-development-kenya"
    ]
  }
};
