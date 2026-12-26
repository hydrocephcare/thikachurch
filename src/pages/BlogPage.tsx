import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { CtaBand, GuideList, PageHero } from "@/components/blocks";
import { blogPosts, getBlogPostBySlug } from "@/lib/blogData";
import { postsInTopic, topics } from "@/lib/blogTopics";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const crumbs = [{ label: "Home", path: "/" }, { label: "Guides", path: "/blog" }];
const popular = ["paybill-vs-till-number-which-is-best-for-your-kenyan-online-store", "understanding-kenyas-data-protection-act-for-your-website", "how-much-should-a-small-business-website-really-cost-in-kenya"].map((slug) => getBlogPostBySlug(slug)!);
const schema = { "@context": "https://schema.org", "@type": "Blog", name: "KenyaAdverts guides", url: `${SITE}/blog`, inLanguage: "en-KE", publisher: { "@id": `${SITE}/#organization` } };

export default function BlogPage() {
  return (
    <>
      <Seo title="Website, SEO and M-Pesa Guides for Kenya | KenyaAdverts" description={`${blogPosts.length} practical guides for Kenyan businesses: website costs, Paybill or Till, M-Pesa integration, data protection, SEO, speed and security.`} path="/blog" jsonLd={[breadcrumbSchema(crumbs), schema]} />
      <PageHero crumbs={crumbs} title="Guides for running a website in Kenya" intro="Costs, payments, SEO, security and planning, explained without the jargon.">
        <nav aria-label="Topics" className="flex flex-wrap gap-x-6 gap-y-3">{topics.map((topic) => <a key={topic.id} href={`#${topic.id}`} className="link">{topic.label}</a>)}</nav>
      </PageHero>
      <section className="band"><div className="wrap"><h2 className="h2 mb-8">Most searched</h2><GuideList posts={popular} /></div></section>
      <div className="wrap space-y-16 pb-20 md:pb-28">
        {topics.map((topic) => (
          <section key={topic.id} id={topic.id} className="grid gap-6 border-t border-border pt-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-14">
            <div><h2 className="text-2xl font-bold">{topic.label}</h2><p className="mt-2 text-muted-foreground">Need it done? <Link to={topic.service.path} className="link">{topic.service.label}</Link></p></div>
            <ul>
              {postsInTopic(topic.id).map((post) => (
                <li key={post.slug} className="border-b border-border py-5 first:pt-0">
                  <h3 className="text-xl font-bold leading-snug"><Link to={`/blog/${post.slug}`} className="hover:text-primary hover:underline">{post.title}</Link></h3>
                  <p className="mt-1.5 text-muted-foreground">{post.excerpt}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand title="Rather have us build it?" />
    </>
  );
}
