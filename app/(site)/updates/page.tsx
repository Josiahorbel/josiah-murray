import type { Metadata } from "next";
import Link from "next/link";
import { HandDrawnV } from "@/components/HandDrawnV";
import { TypeIn } from "@/components/TypeIn";
import { getPosts } from "@/lib/cms";
import { Reveal } from "@/lib/motion";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Updates | Videographer West Yorkshire",
  description:
    "Shoot notes and news from Josiah Murray, videographer working in Halifax, Bradford, Leeds and Calderdale.",
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function UpdatesPage() {
  const posts = await getPosts();

  return (
    <Reveal as="section" className="page-shell" variant="fade-up">
      <h1 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>updates</span>
      </h1>
      <p className="lede">
        notes from set: halifax mornings, bradford streets, leeds offices.
        longer writing lives on the <Link href="/blog">blog</Link>.
      </p>
      <div className="update-list">
        {posts.map((post) => (
          <article key={post.slug} className="update-item">
            <time dateTime={post.date}>
              <TypeIn text={formatDate(post.date)} as="span" />
            </time>
            <div>
              <h2>
                <Link href={`/updates/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
