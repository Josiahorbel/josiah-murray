import type { Metadata } from "next";
import Link from "next/link";
import { BlogImage } from "@/components/blog/BlogImage";
import { HandDrawnV } from "@/components/HandDrawnV";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";
import { formatBlogDate } from "@/sanity/lib/dates";
import { getBlogPosts } from "@/sanity/lib/posts";

export const revalidate = 60;

const title = "Blog";
const description =
  "Longer writing from Josiah Murray, videographer and director of photography in West Yorkshire. Shoot notes stay on the updates page.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: `${title} | ${site.name}`,
    description,
  },
  twitter: {
    card: "summary",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default async function BlogPage() {
  const { posts, error } = await getBlogPosts();

  return (
    <Reveal as="section" className="page-shell" variant="fade-up">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              "@id": `${site.url}/blog#blog`,
              name: `${site.name} blog`,
              description,
              url: `${site.url}/blog`,
              inLanguage: "en-GB",
              author: { "@id": `${site.url}/#person` },
              blogPost: posts.map((post) => ({
                "@type": "BlogPosting",
                headline: post.title,
                url: `${site.url}/blog/${post.slug}`,
                datePublished: post.publishedAt,
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: site.url,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Blog",
                  item: `${site.url}/blog`,
                },
              ],
            },
          ],
        }}
      />
      <h1 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>blog</span>
      </h1>
      <p className="lede">
        longer pieces from the work in west yorkshire. shorter shoot notes
        stay in <Link href="/updates">updates</Link>.
      </p>

      {error ? (
        <p className="blog-status">
          the blog is unavailable just now. please try again shortly.
        </p>
      ) : null}

      {!error && posts.length === 0 ? (
        <p className="blog-status">new writing will land here.</p>
      ) : null}

      <div className="blog-list">
        {posts.map((post) => (
          <article key={post._id} className="blog-card">
            <Link href={`/blog/${post.slug}`} className="blog-card-link">
              {post.mainImage?.asset?._id ? (
                <BlogImage
                  image={post.mainImage}
                  alt=""
                  width={900}
                  height={600}
                  sizes="(max-width: 860px) 100vw, 16rem"
                  className="blog-card-img"
                />
              ) : (
                <div className="blog-card-fallback" aria-hidden="true" />
              )}
              <div>
                <time dateTime={post.publishedAt}>
                  {formatBlogDate(post.publishedAt)}
                </time>
                <h2>{post.title}</h2>
                {post.excerpt ? <p>{post.excerpt}</p> : null}
              </div>
            </Link>
            <BlogMeta post={post} />
          </article>
        ))}
      </div>
    </Reveal>
  );
}

function BlogMeta({
  post,
}: {
  post: {
    categories: Array<{ _id: string; title: string | null }> | null;
    tags: string[] | null;
  };
}) {
  const categories = (post.categories ?? []).filter(
    (category): category is { _id: string; title: string } =>
      Boolean(category?.title),
  );
  const tags = post.tags ?? [];
  if (categories.length === 0 && tags.length === 0) return null;

  return (
    <ul className="blog-tags">
      {categories.map((category) => (
        <li key={category._id}>{category.title}</li>
      ))}
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
