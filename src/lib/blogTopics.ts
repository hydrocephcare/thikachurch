import { blogPosts, type BlogPost } from "@/lib/blogData";

// Posts carry many fine-grained categories. Readers get six topics instead.
export interface Topic { id: string; label: string; categories: string[]; service: { path: string; label: string } }

export const topics: Topic[] = [
  { id: "payments", label: "Payments and online selling", categories: ["E-Commerce", "Marketplaces"], service: { path: "/ecommerce-website-design-kenya", label: "E-commerce website design" } },
  { id: "planning", label: "Costs and planning", categories: ["Pricing & Planning", "Planning", "Infrastructure", "Business Websites", "Global Web Development"], service: { path: "/pricing", label: "Website pricing in Kenya" } },
  { id: "seo", label: "SEO and speed", categories: ["SEO", "Performance"], service: { path: "/seo-website-development", label: "SEO-ready website development" } },
  { id: "security", label: "Security and data protection", categories: ["Security & Compliance", "Security", "Accessibility"], service: { path: "/website-maintenance-support-worldwide", label: "Website maintenance and support" } },
  { id: "apps", label: "Web applications", categories: ["Web Applications", "Web Development"], service: { path: "/custom-web-application-development-kenya", label: "Custom web application development" } },
  { id: "design", label: "Design, content and marketing", categories: [], service: { path: "/business-website-design-kenya", label: "Business website design" } },
];

export function topicFor(post: BlogPost): Topic {
  return topics.find((topic) => topic.categories.includes(post.category)) ?? topics[topics.length - 1];
}

export function postsInTopic(id: string): BlogPost[] {
  return blogPosts.filter((post) => topicFor(post).id === id);
}
