import Link from "next/link";
import { BlogCover } from "@/components/blog/BlogCover";
import { CtaRow, CtaSet } from "@/components/Cta";
import { HandDrawnV } from "@/components/HandDrawnV";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";
import { formatBlogDate } from "@/sanity/lib/dates";
import type { BlogPostCard } from "@/sanity/lib/types";
import { parseYouTubeUrl } from "@/sanity/lib/video";

function formatListDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "Europe/London",
  });
}

export function LatestUpdates({
  posts,
  copy,
}: {
  posts: BlogPostCard[];
  copy?: LocationPage["blog"];
}) {
  if (posts.length === 0) return null;

  const latest = posts[0];
  const previous = posts.slice(1, 5);
  const hasVideo = Boolean(parseYouTubeUrl(latest.youtubeUrl));

  return (
    <Reveal as="section" className="latest-updates" variant="fade-up">
      <h2 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>{copy?.title ?? "latest from the blog"}</span>
      </h2>

      <div
        className={`latest-updates-layout${previous.length === 0 ? " is-single" : ""}`}
      >
        <article className="latest-updates-feature">
          <BlogCover
            mainImage={latest.mainImage}
            youtubeUrl={latest.youtubeUrl}
            alt={latest.title}
            width={1600}
            height={1000}
            sizes="(max-width: 860px) 100vw, 68vw"
            fill
            className="latest-updates-feature-media"
            showPlayBadge={hasVideo}
          />
          <div className="latest-updates-feature-veil" aria-hidden="true" />

          <div className="latest-updates-feature-top">
            <Link className="latest-updates-chip" href="/blog">
              {copy?.chipLabel ?? "read the blog"}
            </Link>
            <Link className="latest-updates-chip is-accent" href="/book">
              {copy?.bookLabel ?? "book an introduction"}
            </Link>
          </div>

          <div className="latest-updates-feature-copy">
            <p className="latest-updates-feature-date">
              <time dateTime={latest.publishedAt}>
                {formatBlogDate(latest.publishedAt)}
              </time>
            </p>
            <h3>{latest.title}</h3>
            {latest.excerpt ? (
              <p className="latest-updates-feature-excerpt">{latest.excerpt}</p>
            ) : null}
            <div className="latest-updates-feature-actions">
              <Link className="btn" href={`/blog/${latest.slug}`}>
                {copy?.readLabel ?? "read post"}
              </Link>
              <Link className="btn-ghost is-on-dark" href="/book#ask-a-question">
                {copy?.askLabel ?? "ask a question"}
              </Link>
            </div>
          </div>
        </article>

        {previous.length > 0 ? (
          <aside className="latest-updates-rail" aria-label="Earlier posts">
            <div className="latest-updates-rail-head">
              <Link href="/blog" className="latest-updates-see-all">
                see all <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="latest-updates-now">
              <span>latest</span>
              <span className="latest-updates-now-line" aria-hidden="true" />
            </p>

            <ul className="latest-updates-timetable">
              {previous.map((post) => {
                const rowHasVideo = Boolean(parseYouTubeUrl(post.youtubeUrl));
                return (
                  <li key={post._id}>
                    <Link href={`/blog/${post.slug}`} className="latest-updates-row">
                      <time dateTime={post.publishedAt}>
                        {formatListDate(post.publishedAt)}
                      </time>
                      <span className="latest-updates-row-copy">
                        <span className="latest-updates-row-title">
                          {rowHasVideo ? (
                            <span className="blog-play-inline" aria-hidden="true" />
                          ) : null}
                          {post.title}
                        </span>
                        {post.excerpt ? (
                          <span className="latest-updates-row-excerpt">
                            {post.excerpt}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        ) : null}
      </div>
      {copy ? <CtaSet group={copy.cta} /> : <CtaRow />}
    </Reveal>
  );
}
