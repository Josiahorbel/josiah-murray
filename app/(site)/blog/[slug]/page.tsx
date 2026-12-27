import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toPlainText } from "@portabletext/react";
import { BlogImage } from "@/components/blog/BlogImage";
import { PortableBody } from "@/components/blog/PortableBody";
import { YouTubeLite } from "@/components/blog/YouTubeLite";
import { Cta, CtaRow } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";
import { formatBlogDate } from "@/sanity/lib/dates";
import { imageHasAsset, imageUrl } from "@/sanity/lib/image";
import { getBlogPost, getBlogSlugs } from "@/sanity/lib/posts";
import type { BlogPost, SanityImage } from "@/sanity/lib/types";
import {
  parseYouTubeUrl,
  youtubeThumbnailUrl,
  youtubeWatchUrl,
  videoEmbedSrc,
} from "@/sanity/lib/video";

export const revalidate = 60;
/** Allow newly published Sanity posts without a full rebuild. Unknown slugs still use not-found.tsx. */
export const dynamicParams = true;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

function canonicalPath(post: BlogPost) {
  const override = post.seo?.canonicalUrl?.trim();
  if (!override) return `/blog/${post.slug}`;
  try {
    const url = new URL(override);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.toString();
    }
  } catch {
    return `/blog/${post.slug}`;
  }
  return `/blog/${post.slug}`;
}

function socialImage(post: BlogPost): SanityImage | null {
  if (imageHasAsset(post.seo?.ogImage)) return post.seo.ogImage;
  if (imageHasAsset(post.mainImage)) return post.mainImage;
  return null;
}

function pageCopy(post: BlogPost) {
  return {
    title: post.seo?.metaTitle?.trim() || post.title,
    description: post.seo?.metaDescription?.trim() || post.excerpt || "",
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch((error) => {
    console.error("Failed to load blog metadata", error);
    return null;
  });
  if (!post) return { title: "Blog" };

  const { title, description } = pageCopy(post);
  const canonical = canonicalPath(post);
  const sanityImage = imageUrl(socialImage(post), 1200, 630);
  const youtube = parseYouTubeUrl(post.youtubeUrl);
  const youtubePoster = youtube
    ? youtubeThumbnailUrl(youtube.id, "hqdefault")
    : null;
  const keywords = [
    post.seo?.focusKeyword,
    ...(post.tags ?? []),
    ...(post.categories ?? []).map((category) => category?.title),
  ].filter((keyword): keyword is string => Boolean(keyword));

  const openGraphImages = sanityImage
    ? [
        {
          url: sanityImage.src,
          width: sanityImage.width,
          height: sanityImage.height,
          alt: socialImage(post)?.alt || post.title,
        },
      ]
    : youtubePoster
      ? [
          {
            url: youtubePoster,
            width: 1280,
            height: 720,
            alt: post.title,
          },
        ]
      : undefined;

  const isSamplePost = post.slug === "channel-launch-first-video";
  const shouldNoIndex = Boolean(post.seo?.noIndex) || isSamplePost;
  const shareImages =
    openGraphImages ??
    [
      {
        url: site.defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — videographer, West Yorkshire`,
      },
    ];

  return {
    title: post.seo?.metaTitle?.trim() ? { absolute: title } : post.title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: { canonical },
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "article",
      url: canonical,
      title,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: post.author ? [post.author] : [site.name],
      tags: post.tags ?? undefined,
      images: shareImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImages[0].url],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch((error) => {
    console.error("Failed to load blog post", error);
    throw error;
  });
  if (!post) notFound();

  const { description } = pageCopy(post);
  const pageUrl = `${site.url}/blog/${post.slug}`;
  const youtube = parseYouTubeUrl(post.youtubeUrl);
  const image = imageUrl(post.mainImage, 1600, 900);
  const youtubePoster = youtube
    ? youtubeThumbnailUrl(youtube.id, "hqdefault")
    : null;
  const categories = (post.categories ?? []).filter(
    (category): category is { _id: string; title: string; slug: string | null } =>
      Boolean(category?.title),
  );
  const articleBody = post.body?.length ? toPlainText(post.body) : undefined;
  const jsonLdImage = image?.src ?? youtubePoster ?? undefined;

  return (
    <article className="blog-post">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${pageUrl}#article`,
              headline: post.title,
              description,
              image: jsonLdImage ? [jsonLdImage] : undefined,
              datePublished: post.publishedAt,
              dateModified: post._updatedAt,
              inLanguage: "en-GB",
              articleBody,
              keywords: post.seo?.focusKeyword || undefined,
              articleSection: categories.map((category) => category.title),
              author: {
                "@type": "Person",
                "@id": `${site.url}/#person`,
                name: post.author || site.name,
                url: site.url,
              },
              publisher: {
                "@type": "Person",
                "@id": `${site.url}/#person`,
                name: site.name,
                url: site.url,
              },
              mainEntityOfPage: pageUrl,
              url: pageUrl,
            },
            ...(youtube
              ? [
                  {
                    "@type": "VideoObject",
                    "@id": `${pageUrl}#video`,
                    name: post.title,
                    description,
                    thumbnailUrl: [youtubeThumbnailUrl(youtube.id, "hqdefault")],
                    uploadDate: post.publishedAt,
                    embedUrl: videoEmbedSrc(youtube),
                    contentUrl: youtubeWatchUrl(youtube.id),
                    publisher: {
                      "@type": "Person",
                      "@id": `${site.url}/#person`,
                      name: site.name,
                      url: site.url,
                    },
                  },
                ]
              : []),
            {
              "@type": "BreadcrumbList",
              "@id": `${pageUrl}#breadcrumbs`,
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
                {
                  "@type": "ListItem",
                  position: 3,
                  name: post.title,
                  item: pageUrl,
                },
              ],
            },
          ],
        }}
      />

      {youtube ? (
        <Reveal as="div" className="blog-featured-video" variant="fade-up">
          <YouTubeLite video={youtube} title={post.title} priority />
        </Reveal>
      ) : null}

      <Reveal as="header" className="blog-post-header" variant="fade-up">
        <nav className="blog-crumbs" aria-label="Breadcrumb">
          <Link href="/">home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>
        <p className="kicker">
          <time dateTime={post.publishedAt}>
            {formatBlogDate(post.publishedAt, "long")}
          </time>
          {post.author ? <span> · {post.author}</span> : null}
        </p>
        <h1>{post.title}</h1>
        {post.excerpt ? <p className="blog-excerpt">{post.excerpt}</p> : null}
        {categories.length > 0 || (post.tags?.length ?? 0) > 0 ? (
          <ul className="blog-tags">
            {categories.map((category) => (
              <li key={category._id}>{category.title}</li>
            ))}
            {(post.tags ?? []).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
        <CtaRow className="is-tight" />
      </Reveal>

      {!youtube && post.mainImage?.asset?._id ? (
        <figure className="blog-hero">
          <BlogImage
            image={post.mainImage}
            width={1600}
            height={900}
            sizes="(max-width: 860px) 100vw, 46rem"
            priority
            className="blog-hero-img"
          />
        </figure>
      ) : null}

      <PortableBody
        value={post.body}
        midpoint={
          <CtaRow>
            <Cta tone="yellow" />
          </CtaRow>
        }
      />

      <CtaRow className="is-end">
        <Cta />
        <Cta action="availability" tone="purple" />
      </CtaRow>

      <Link className="back" href="/blog">
        ← blog
      </Link>
    </article>
  );
}
