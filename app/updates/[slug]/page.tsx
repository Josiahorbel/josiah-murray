import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { RichText } from "@/components/RichText";
import { TypeIn } from "@/components/TypeIn";
import { getPost, getPosts } from "@/lib/cms";
import { Parallax, Reveal } from "@/lib/motion";
import { site } from "@/lib/site";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Update" };
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function UpdatePage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          datePublished: post.date,
          description: post.excerpt,
          author: { "@type": "Person", name: site.name },
          url: `${site.url}/updates/${post.slug}`,
        }}
      />
      <article className="article">
        <Reveal as="div" className="article-copy" variant="fade-up">
          <TypeIn
            as="p"
            className="kicker"
            text={formatDate(post.date)}
            onceVisible={false}
          />
          <h1>{post.title}</h1>
          <RichText text={post.body} />
          <Link className="back" href="/updates">
            ← updates
          </Link>
        </Reveal>
        <Parallax speed={0.1}>
          <PlaceholderMedia
            label="cover still"
            aspect="4 / 5"
            src={post.cover}
            alt={post.title}
            tape="spring"
          />
        </Parallax>
      </article>
    </>
  );
}
