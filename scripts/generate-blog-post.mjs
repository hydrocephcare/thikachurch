// Generates one new, long-form, SEO-oriented blog post using the Groq API
// and appends it to src/lib/blogData.ts + src/lib/blogContent.tsx.
//
// Run by .github/workflows/daily-blog.yml on a daily schedule. Requires
// GROQ_API_KEY in the environment. Exits non-zero (without writing anything)
// if the generated content fails validation, so a bad generation never gets
// committed automatically.

import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const BLOG_DATA_PATH = resolve(root, "src/lib/blogData.ts");
const BLOG_CONTENT_PATH = resolve(root, "src/lib/blogContent.tsx");
const USED_TOPICS_PATH = resolve(root, "scripts/blog-topics-used.json");
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const WHATSAPP_URL = "https://wa.me/254115475543";

if (!GROQ_API_KEY) {
  console.error("Missing GROQ_API_KEY environment variable.");
  process.exit(1);
}

// A broad topic pool covering Kenya-specific and general/global web topics,
// so the automated blog doesn't become one-note. The script skips any topic
// whose slug already exists in blogData.ts, cycling through this list before
// ever repeating.
const TOPIC_POOL = [
  { topic: "How much should a small business website really cost", category: "Pricing & Planning" },
  { topic: "M-Pesa integration options for Kenyan e-commerce sites", category: "E-Commerce" },
  { topic: "Mobile-first design: why it matters more in Kenya than almost anywhere else", category: "Web Design" },
  { topic: "WordPress vs a custom-built website: an honest comparison", category: "Web Development" },
  { topic: "What makes a website actually load fast on a budget phone", category: "Performance" },
  { topic: "Website accessibility basics every business site should get right", category: "Accessibility" },
  { topic: "How to write website copy that actually converts visitors into enquiries", category: "Content Strategy" },
  { topic: "Choosing between a Paybill and a Till Number for your online store", category: "E-Commerce" },
  { topic: "The Kenya Data Protection Act and what it means for your website", category: "Security & Compliance" },
  { topic: "Booking and appointment systems: what small service businesses actually need", category: "Web Applications" },
  { topic: "Headless commerce explained simply, and when it's overkill", category: "E-Commerce" },
  { topic: "How schools in Kenya can use their website for more than admissions", category: "Education Websites" },
  { topic: "A practical guide to website backups that actually get tested", category: "Security & Compliance" },
  { topic: "Progressive Web Apps: a lighter alternative to a native mobile app", category: "Web Development" },
  { topic: "What a marketplace website needs before its first real seller signs up", category: "Marketplaces" },
  { topic: "Donation and giving pages for churches and NGOs: what works", category: "Organisation Websites" },
  { topic: "Core Web Vitals explained without the jargon", category: "Performance" },
  { topic: "Why your website needs Google Search Console, not just Analytics", category: "SEO" },
  { topic: "Designing a restaurant website that actually drives orders", category: "Web Design" },
  { topic: "What changes when you move from Instagram-only sales to a real online store", category: "E-Commerce" },
  { topic: "Real estate websites: the features buyers actually use", category: "Web Design" },
  { topic: "A field guide to choosing a domain name that won't age badly", category: "Planning" },
  { topic: "What a custom dashboard actually replaces in a growing business", category: "Web Applications" },
  { topic: "Website security basics for a small business owner, not a developer", category: "Security & Compliance" },
  { topic: "Internal linking: the free SEO upgrade most small sites skip", category: "SEO" },
  { topic: "Logistics and delivery company websites: tracking, quotes and trust", category: "Web Design" },
  { topic: "When a landing page beats a full website for a new product launch", category: "Marketing" },
  { topic: "Video and streaming on a website without building your own Netflix", category: "Web Applications" },
  { topic: "What makes a portfolio website actually get a freelancer hired", category: "Portfolio Websites" },
  { topic: "Multi-vendor marketplaces: moderation, trust and the hard parts", category: "Marketplaces" },
  { topic: "A realistic look at AI chatbots on small business websites", category: "Web Development" },
  { topic: "Why redesigns go wrong, and the audit that prevents it", category: "Web Design" },
  { topic: "Choosing hosting for a Kenyan business: what actually matters", category: "Infrastructure" },
  { topic: "Writing FAQ content that reduces support messages, not just fills space", category: "Content Strategy" },
  { topic: "What a membership or subscription website needs technically", category: "Web Applications" },
  { topic: "Analytics every small business owner should actually check monthly", category: "SEO" },
  { topic: "Building trust online when you have no physical shopfront", category: "Marketing" },
  { topic: "Email vs WhatsApp as a primary contact channel for a Kenyan business site", category: "Marketing" },
  { topic: "What a school management portal adds beyond a public website", category: "Education Websites" },
  { topic: "Planning a website redesign without losing your Google rankings", category: "SEO" },
  // Leave out searches a service, town or pricing page already targets, or the two compete.
  // Added December 2026 from Google's own search suggestions for Kenya. "search" is the phrase people type.
  { topic: "Domain registration in Kenya: .co.ke or .com, and what to check before you buy", search: "domain registration in kenya", category: "Planning" },
  { topic: "How to start an online store in Kenya, step by step", search: "how to start an online store in kenya", category: "E-Commerce" },
  { topic: "Website or Facebook page: which one a Kenyan business needs first", search: "website or facebook page for business", category: "Business Websites" },
  { topic: "What website maintenance covers and how to compare quotes in Kenya", search: "website maintenance cost in kenya", category: "Pricing & Planning" },
  { topic: "How long it takes to build a website, and what causes delays", search: "how long does it take to build a website", category: "Planning" },
  { topic: "Local SEO in Kenya: how nearby customers find you on Google and Maps", search: "local seo kenya", category: "SEO" },
  { topic: "How to choose a school management system in Kenya", search: "school management system kenya", category: "Web Applications" },
  { topic: "E-commerce website prices in Kenya: the features that raise the cost", search: "ecommerce website price in kenya", category: "Pricing & Planning" },
  { topic: "How to sell clothes and shoes online in Kenya", search: "how to sell clothes online in kenya", category: "E-Commerce" },
  { topic: "SACCO websites: what members look for and what to keep secure", search: "sacco website", category: "Organisation Websites" },
  { topic: "WhatsApp Business app or WhatsApp Business API: which one fits your business", search: "whatsapp business api kenya", category: "Marketing" },
  { topic: "Business email on your own domain: why it matters and how to set it up", search: "business email kenya", category: "Planning" },
  { topic: "Hotel websites in Kenya: taking direct bookings", search: "hotel websites in kenya", category: "Web Design" },
  { topic: "Free websites: what you give up, and when free is enough", search: "free website kenya", category: "Pricing & Planning" },
  { topic: "Point of sale and website together: keeping stock in step", search: "pos system kenya", category: "Web Applications" },
  { topic: "Law firm websites in Kenya: what clients check before they call", search: "law firm websites in kenya", category: "Web Design" },
  { topic: "Car sales websites: listings, photos and enquiries that work", search: "car sales website kenya", category: "Web Design" },
  { topic: "NGO websites: what donors and partners expect to find", search: "ngo website examples", category: "Organisation Websites" },
  { topic: "How to sell ebooks and digital products online in Kenya", search: "how to sell ebooks online in kenya", category: "E-Commerce" },
  { topic: "Hospital and clinic websites: what patients need first", search: "hospital websites in kenya", category: "Web Design" },
  { topic: "Google Ads or SEO: where a small Kenyan business should start", search: "google ads kenya", category: "Marketing" },
  { topic: "Website redesign cost: when to repair and when to rebuild", search: "website redesign cost", category: "Pricing & Planning" },
  { topic: "How to sell products online in Kenya without your own shop", search: "how to sell products online in kenya", category: "E-Commerce" },
  { topic: "Tours and travel websites: from enquiry to paid booking", search: "tours and travel website", category: "Web Design" },
  { topic: "Can AI build your business website? What it does well and where it falls short", search: "how long does it take to build a website with ai", category: "Web Development" },
  { topic: "What to prepare before you hire a web developer in Kenya", search: "website developer kenya", category: "Planning" },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function pickModel() {
  const res = await fetch("https://api.groq.com/openai/v1/models", {
    headers: { Authorization: `Bearer ${GROQ_API_KEY}` },
  });
  if (!res.ok) throw new Error(`Failed to list Groq models: ${res.status}`);
  const { data } = await res.json();
  const ids = data.map((m) => m.id);

  // Prefer a known strong general-purpose chat model if it's currently
  // active; otherwise fall back to any model that isn't obviously
  // audio/moderation/guard-only, so this doesn't break if the preferred
  // model is deprecated.
  const preferred = ["llama-3.3-70b-versatile", "llama-3.1-70b-versatile", "openai/gpt-oss-120b", "mixtral-8x7b-32768"];
  for (const id of preferred) {
    if (ids.includes(id)) return id;
  }
  const fallback = ids.find((id) => !/whisper|guard|moderation|tts/i.test(id));
  if (!fallback) throw new Error("No suitable Groq chat model found.");
  console.log(`Preferred models unavailable, falling back to: ${fallback}`);
  return fallback;
}

async function generateArticle(model, topic, category, search) {
  const systemPrompt = `You are a professional web development and SEO content writer for KenyaAdverts, a Kenyan web design and development agency (website: www.kenyaadverts.co.ke, WhatsApp: 0115 475 543, starter websites from KES 5,000). Write genuinely useful, specific, non-generic long-form articles.

CRITICAL - do not fabricate specific numbers you cannot know are true: no invented KES price ranges for things you have not been given real data on (hosting costs, maintenance fees, SEO retainer costs, etc.), no invented percentage statistics ("X% of traffic is mobile"), no invented client names, testimonials, case studies, or survey results presented as real. Where a cost or stat would strengthen the article, either omit it, or clearly hedge it as a general industry pattern without a specific invented number (e.g. "hosting costs vary widely by provider and traffic" rather than "hosting costs KES 1,000-5,000/month"). The ONLY pricing fact you may state as fact is: KenyaAdverts starter websites begin from KES 5,000. Output ONLY valid JSON matching the exact schema given, no markdown fences, no commentary.`;

  const userPrompt = `Write a long-form blog article on this topic: "${topic}" (category: "${category}").
${search ? `\nPeople find this article by searching Google for "${search}". Answer that search directly in the intro, and use the phrase naturally in the title and one heading. Write it as correct English, never as a quoted search phrase.\n` : ""}
Return ONLY a JSON object with this exact shape:
{
  "title": "string, compelling, specific, under 70 chars",
  "metaTitle": "string, under 60 chars, starts with the subject, ends with | KenyaAdverts",
  "metaDescription": "string, under 160 chars, compelling",
  "excerpt": "string, 1-2 sentences summarizing the article",
  "tags": ["4-6 relevant lowercase tags"],
  "readTime": "string like '8 min'",
  "intro": "string, 2-3 sentences setting up the article",
  "sections": [
    { "heading": "string", "paragraphs": ["string", "string"], "bullets": ["optional array of strings, omit if not needed"] }
  ],
  "conclusion": "string, 2-3 sentences wrapping up with a practical takeaway"
}

Requirements:
- At least 5 sections, each with at least 2 substantive paragraphs (not one-liners).
- Total article length should be genuinely long-form: aim for 1100-1600 words across intro+sections+conclusion combined.
- Be specific and practical, not generic filler. No invented statistics, client names or case studies presented as real unless clearly hypothetical.
- Where naturally relevant, mention that KenyaAdverts builds this kind of thing and can be reached on WhatsApp, but don't force it into every section - at most 1-2 natural mentions.
- Plain text only in every string: no markdown, no line breaks, no lists inside paragraphs. Put lists in "bullets".
- For fees, taxes, laws and rules that change (Safaricom, KeNIC, KRA, ODPC, Google), tell the reader to confirm the current terms with that provider instead of stating figures.
- The payment service is called M-Pesa. The reader is a business owner, not a programmer: explain what they get and what to ask for, never how the code or API works.
- Do not state which documents, IDs, licences or registrations something requires, who is allowed to apply, or that something ranks higher on Google, unless this prompt says so. A wrong rule harms the reader: leave it out and tell them who to ask.
- Do not wrap the JSON in markdown code fences. Output raw JSON only.`;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 4000,
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Groq API error ${res.status}: ${text}`);
  }

  const json = await res.json();
  const content = json.choices?.[0]?.message?.content;
  if (!content) throw new Error("Groq response had no content.");

  let parsed;
  try {
    parsed = JSON.parse(content.replace(/\u2011/g, "-").replace(/\bM[- ]?Pay\b/gi, "M-Pesa"));
  } catch (err) {
    throw new Error(`Groq response was not valid JSON: ${err.message}\n${content.slice(0, 500)}`);
  }
  return parsed;
}

function validateArticle(article) {
  const errors = [];
  if (!article.title || article.title.length < 10) errors.push("title missing or too short");
  if (!article.metaTitle) errors.push("metaTitle missing");
  if (/\bM.?Pay\b/i.test(JSON.stringify(article))) errors.push("misnames M-Pesa");
  if (/(KES|KSh?s?)\.?\s?\d/i.test(JSON.stringify(article).replace(/KES 5,000/g, ""))) errors.push("states a price we have not confirmed");
  if (!article.metaDescription) errors.push("metaDescription missing");
  if (!article.excerpt) errors.push("excerpt missing");
  if (!Array.isArray(article.tags) || article.tags.length < 3) errors.push("tags missing or too few");
  if (!article.intro || article.intro.length < 50) errors.push("intro missing or too short");
  if (!Array.isArray(article.sections) || article.sections.length < 4) errors.push("fewer than 4 sections");
  if (!article.conclusion || article.conclusion.length < 50) errors.push("conclusion missing or too short");

  const wordCount = [
    article.intro ?? "",
    ...(article.sections ?? []).flatMap((s) => [s.heading ?? "", ...(s.paragraphs ?? [])]),
    article.conclusion ?? "",
  ].join(" ").split(/\s+/).filter(Boolean).length;

  if (wordCount < 700) errors.push(`article too short (${wordCount} words, need 700+)`);

  for (const [i, section] of (article.sections ?? []).entries()) {
    if (!section.heading) errors.push(`section ${i} missing heading`);
    if (!Array.isArray(section.paragraphs) || section.paragraphs.length < 1) errors.push(`section ${i} missing paragraphs`);
    for (const text of [...(section.paragraphs ?? []), ...(section.bullets ?? [])]) if (typeof text !== "string" || text.trim().length < 5 || /\n|\*\*/.test(text)) errors.push(`section ${i} has malformed text`);
  }

  return { valid: errors.length === 0, errors, wordCount };
}

async function main() {
  const [blogDataSrc, blogContentSrc] = await Promise.all([
    readFile(BLOG_DATA_PATH, "utf8"),
    readFile(BLOG_CONTENT_PATH, "utf8"),
  ]);

  // Track used topics explicitly by the TOPIC_POOL's own text, in a small
  // state file - NOT by checking whether slugify(topic) appears as an
  // existing slug. That earlier approach was broken: the LLM writes its own
  // title (which often differs in wording/capitalization from the topic
  // string), so the derived slug rarely matched, and the same topic got
  // picked and generated multiple times (shipped 3 duplicate "M-Pesa
  // integration" posts and 2 near-duplicate "website cost" posts on
  // 2026-10-17 before this fix).
  let usedTopics = [];
  try {
    usedTopics = JSON.parse(await readFile(USED_TOPICS_PATH, "utf8"));
  } catch {
    usedTopics = [];
  }
  const usedTopicsSet = new Set(usedTopics);

  const nextTopic = TOPIC_POOL.find(({ topic }) => !usedTopicsSet.has(topic));
  if (!nextTopic) {
    console.log("All topics in the pool have been used. Nothing to generate today - add more topics to TOPIC_POOL.");
    process.exit(0);
  }

  console.log(`Generating article for topic: "${nextTopic.topic}"`);
  const model = await pickModel();
  console.log(`Using model: ${model}`);

  let article;
  let validation = { valid: false, errors: ["no attempt made"] };
  for (let attempt = 1; attempt <= 3 && !validation.valid; attempt++) {
    try {
      article = await generateArticle(model, nextTopic.topic, nextTopic.category, nextTopic.search);
      validation = validateArticle(article);
    } catch (err) {
      validation = { valid: false, errors: [err.message] };
    }
    if (!validation.valid) console.log(`Attempt ${attempt} rejected: ${validation.errors.join("; ")}`);
  }

  if (!validation.valid) {
    console.error("Generated article failed validation:", validation.errors);
    console.error("Not writing anything. Exiting with failure so this doesn't get committed.");
    process.exit(1);
  }

  console.log(`Article validated: ${validation.wordCount} words, ${article.sections.length} sections.`);

  const existingSlugs = new Set([...blogDataSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
  let slug = slugify(article.title);
  if (existingSlugs.has(slug)) {
    // Defensive fallback: if the generated title happens to slugify to an
    // already-used URL, disambiguate rather than silently colliding.
    let n = 2;
    while (existingSlugs.has(`${slug}-${n}`)) n++;
    slug = `${slug}-${n}`;
    console.log(`Slug collision detected, using "${slug}" instead.`);
  }
  const today = new Date().toISOString().slice(0, 10);

  // --- Append to blogData.ts ---
  const newPostEntry = `  {
    id: "${slug}",
    slug: "${slug}",
    title: ${JSON.stringify(article.title)},
    metaTitle: ${JSON.stringify(article.metaTitle)},
    metaDescription: ${JSON.stringify(article.metaDescription)},
    excerpt: ${JSON.stringify(article.excerpt)},
    category: ${JSON.stringify(nextTopic.category)},
    tags: ${JSON.stringify(article.tags)},
    readTime: "${Math.max(2, Math.round(validation.wordCount / 200))} min",
    publishedAt: "${today}",
    updatedAt: "${today}",
    featured: false,
  },\n`;

  const updatedBlogData = blogDataSrc.replace(
    /export const blogPosts: BlogPost\[\] = \[\n/,
    `export const blogPosts: BlogPost[] = [\n${newPostEntry}`
  );

  // A readable copy for the approval issue opened by the workflow.
  if (process.env.DRAFT_PATH) {
    const body = article.sections.flatMap((x) => [`## ${x.heading}`, ...x.paragraphs, ...(x.bullets?.length ? [x.bullets.map((b) => `- ${b}`).join("\n")] : [])]);
    await writeFile(process.env.DRAFT_PATH, [`# ${article.title}`, `*Google description: ${article.metaDescription}*`, article.intro, ...body, article.conclusion].join("\n\n") + "\n");
  }

  // --- Append to blogContent.tsx ---
  const sectionsLiteral = article.sections
    .map((s) => {
      const bulletsLiteral = Array.isArray(s.bullets) && s.bullets.length > 0 ? `, bullets: ${JSON.stringify(s.bullets)}` : "";
      return `{ heading: ${JSON.stringify(s.heading)}, paragraphs: ${JSON.stringify(s.paragraphs)}${bulletsLiteral} }`;
    })
    .join(", ");

  const ctaNote = `If this is a project you're working through right now, KenyaAdverts builds exactly this kind of website - message us on WhatsApp (0115 475 543) and we'll talk through what you actually need.`;
  const conclusionWithCta = `${article.conclusion} ${ctaNote}`;

  const newArticleEntry = `  "${slug}": { intro: ${JSON.stringify(article.intro)}, sections: [${sectionsLiteral}], conclusion: ${JSON.stringify(conclusionWithCta)} },\n`;

  const updatedBlogContent = blogContentSrc.replace(
    /const articles: Record<string, \{ intro: string; sections: Array<\{ heading: string; paragraphs: string\[\]; bullets\?: string\[\] \}>; conclusion: string \}> = \{\n/,
    (match) => `${match}${newArticleEntry}`
  );

  await writeFile(BLOG_DATA_PATH, updatedBlogData, "utf8");
  await writeFile(BLOG_CONTENT_PATH, updatedBlogContent, "utf8");
  await writeFile(USED_TOPICS_PATH, JSON.stringify([...usedTopics, nextTopic.topic], null, 2) + "\n", "utf8");

  console.log(`Wrote new post: /blog/${slug}`);
  console.log(`WhatsApp CTA included: ${WHATSAPP_URL}`);
}

main().catch((err) => {
  console.error("Blog generation failed:", err.message);
  process.exit(1);
});
