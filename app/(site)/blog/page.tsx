import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { BlogCover } from "@/components/blog/BlogCover";
import { Cta, CtaRow } from "@/components/Cta";
import { HandDrawnV } from "@/components/HandDrawnV";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/lib/motion";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { formatBlogDate } from "@/sanity/lib/dates";
import { getBlogPosts } from "@/sanity/lib/posts";
import { parseYouTubeUrl } from "@/sanity/lib/video";

export const revalidate = 60;

const title = "Blog";
const description =
  "Writing from Josiah Murray, videographer and director of photography in Halifax and West Yorkshire.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/blog",
});

const SAMPLE_BLOG_SLUGS = new Set(["channel-launch-first-video"]);

export default async function BlogPage() {
  const { posts: allPosts, error } = await getBlogPosts();
  const posts = allPosts.filter((post) => !SAMPLE_BLOG_SLUGS.has(post.slug));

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
      <p className="lede">writing from the work in west yorkshire.</p>
      <CtaRow className="is-intro" />

      {error ? (
        <p className="blog-status">
          the blog is unavailable just now. please try again shortly.
        </p>
      ) : null}

      {!error && posts.length === 0 ? (
        <p className="blog-status">new writing will land here.</p>
      ) : null}

      <div className="blog-list">
        {posts.map((post, index) => {
          const hasVideo = Boolean(parseYouTubeUrl(post.youtubeUrl));
          return (
            <Fragment key={post._id}>
              {index > 0 && index % 3 === 0 ? (
                <CtaRow>
                  <Cta tone="yellow" />
                </CtaRow>
              ) : null}
              <article className="blog-card">
                <Link href={`/blog/${post.slug}`} className="blog-card-link">
                  <BlogCover
                    mainImage={post.mainImage}
                    youtubeUrl={post.youtubeUrl}
                    alt=""
                    width={900}
                    height={600}
                    sizes="(max-width: 860px) 100vw, 16rem"
                    className="blog-card-media"
                    showPlayBadge={hasVideo}
                  />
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
            </Fragment>
          );
        })}
      </div>

      <CtaRow className="is-end">
        <Cta />
        <Cta action="book" tone="purple" />
      </CtaRow>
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
