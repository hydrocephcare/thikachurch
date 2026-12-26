import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import { Breadcrumbs, CtaBand, GuideList } from "@/components/blocks";
import NotFound from "@/pages/NotFound";
import { getLoadedArticles, loadArticles } from "@/lib/articles";
import { getBlogPostBySlug } from "@/lib/blogData";
import { postsInTopic, topicFor } from "@/lib/blogTopics";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE, formatDate } from "@/lib/site";

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function BlogPostPage() {
  const { slug = "" } = useParams();
  const post = getBlogPostBySlug(slug);
  const [articles, setArticles] = useState(getLoadedArticles);
  useEffect(() => { if (!articles) loadArticles().then(setArticles); }, [articles]);
  if (!post) return <NotFound />;

  const article = articles?.[slug];
  const topic = topicFor(post);
  const path = `/blog/${post.slug}`;
  const siblings = postsInTopic(topic.id);
  const position = siblings.findIndex((item) => item.slug === slug);
  // Neighbours in the topic, so every guide is linked from several others.
  const related = [1, 2, 3].map((step) => siblings[(position + step) % siblings.length]).filter((item, index, list) => item.slug !== slug && list.indexOf(item) === index);
  const crumbs = [{ label: "Home", path: "/" }, { label: "Guides", path: "/blog" }, { label: post.title, path }];
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.metaDescription, image: `${SITE}/og-image.jpg`,
    datePublished: post.publishedAt, dateModified: post.updatedAt, inLanguage: "en-KE", articleSection: topic.label, keywords: post.tags.join(", "),
    mainEntityOfPage: `${SITE}${path}`,
    author: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "KenyaAdverts", url: SITE },
    publisher: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "KenyaAdverts", logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png` } },
  };

  return (
    <>
      <Seo title={post.metaTitle} description={post.metaDescription} path={path} type="article" published={post.publishedAt} modified={post.updatedAt} jsonLd={[breadcrumbSchema(crumbs), schema]} />
      <article>
        <header className="border-b border-border bg-muted">
          <div className="wrap py-10 md:py-14">
            <Breadcrumbs crumbs={[...crumbs.slice(0, 2), { label: topic.label, path }]} />
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] md:text-[3.4rem]">{post.title}</h1>
            <p className="mt-5 text-muted-foreground">Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>, {post.readTime} read</p>
          </div>
        </header>
        <div className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_17rem] lg:gap-20">
          <div className="max-w-[44rem]">
            {article ? (
              <>
                <p className="text-xl leading-relaxed">{article.intro}</p>
                <div className="prose mt-4 max-w-none">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 id={anchor(section.heading)}>{section.heading}</h2>
                      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                    </section>
                  ))}
                  <h2>In short</h2>
                  <p>{article.conclusion}</p>
                </div>
              </>
            ) : <p className="min-h-[60vh] text-xl leading-relaxed">{post.excerpt}</p>}
          </div>
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            {article && <nav aria-label="On this page" className="hidden lg:block"><p className="font-bold">On this page</p><ul className="mt-3 space-y-2.5 text-[0.95rem]">{article.sections.map((section) => <li key={section.heading}><a href={`#${anchor(section.heading)}`} className="text-muted-foreground hover:text-foreground hover:underline">{section.heading}</a></li>)}</ul></nav>}
            <div className="border-t-2 border-primary pt-4"><p className="font-bold">Need help with this?</p><p className="mt-1 text-muted-foreground">We build this kind of thing for Kenyan businesses.</p><Link to={topic.service.path} className="link mt-3 inline-block">{topic.service.label}</Link></div>
          </aside>
        </div>
      </article>
      <section className="band border-t border-border"><div className="wrap"><h2 className="h2 mb-8">Read next</h2><GuideList posts={related} /></div></section>
      <CtaBand />
    </>
  );
}
