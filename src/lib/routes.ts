import { servicePages } from "@/lib/servicePages";
import { cityPages } from "@/lib/cityPages";
import { blogPosts } from "@/lib/blogData";

export const serviceSlugs = Object.keys(servicePages);
export const citySlugs = Object.keys(cityPages);
export const CHURCH_PATH = "/church-website-design-kenya";

/** Every indexable URL. Drives prerendering and the sitemap. */
export const publicRoutes: { path: string; lastmod?: string }[] = [
  ...["/", "/services", "/pricing", "/portfolio", "/about", "/contact", "/order", "/book-appointment", "/faq", "/blog", "/privacy", CHURCH_PATH].map((path) => ({ path })),
  ...serviceSlugs.map((slug) => ({ path: `/${slug}` })),
  ...citySlugs.map((slug) => ({ path: `/${slug}` })),
  ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.updatedAt || post.publishedAt })),
];
