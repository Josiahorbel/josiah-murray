import Image from "next/image";
import Link from "next/link";
import { HandDrawnV } from "@/components/HandDrawnV";
import type { Post } from "@/lib/cms";
import { Reveal } from "@/lib/motion";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatListDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  });
}

export function LatestUpdates({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  const [latest, ...previous] = posts;

  return (
    <Reveal as="section" className="latest-updates" variant="fade-up">
      <h2 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>latest updates</span>
      </h2>

      <div className="latest-updates-layout">
        <article className="latest-updates-feature">
          {latest.cover ? (
            <Image
              src={latest.cover}
              alt=""
              fill
              sizes="(max-width: 860px) 100vw, 68vw"
              className="latest-updates-feature-img"
              priority
            />
          ) : (
            <div className="latest-updates-feature-fallback" aria-hidden="true" />
          )}
          <div className="latest-updates-feature-veil" aria-hidden="true" />

          <div className="latest-updates-feature-top">
            <Link className="latest-updates-chip" href="/updates">
              read all updates
            </Link>
            <Link className="latest-updates-chip is-accent" href="/book">
              book an introduction
            </Link>
          </div>

          <div className="latest-updates-feature-copy">
            <p className="latest-updates-feature-date">
              <time dateTime={latest.date}>{formatDate(latest.date)}</time>
            </p>
            <h3>{latest.title}</h3>
            <p className="latest-updates-feature-excerpt">{latest.excerpt}</p>
            <div className="latest-updates-feature-actions">
              <Link className="btn" href={`/updates/${latest.slug}`}>
                read update
              </Link>
              <Link className="btn-ghost is-on-dark" href="/book#ask-a-question">
                ask a question
              </Link>
            </div>
          </div>
        </article>

        <aside className="latest-updates-rail" aria-label="Previous updates">
          <div className="latest-updates-rail-head">
            <Link href="/blog" className="latest-updates-see-all">
              blog
            </Link>
            <Link href="/updates" className="latest-updates-see-all">
              see all <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="latest-updates-now">
            <span>latest</span>
            <span className="latest-updates-now-line" aria-hidden="true" />
          </p>

          <ul className="latest-updates-timetable">
            {previous.map((post) => (
              <li key={post.slug}>
                <Link href={`/updates/${post.slug}`} className="latest-updates-row">
                  <time dateTime={post.date}>{formatListDate(post.date)}</time>
                  <span className="latest-updates-row-copy">
                    <span className="latest-updates-row-title">{post.title}</span>
                    <span className="latest-updates-row-excerpt">{post.excerpt}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Reveal>
  );
}
