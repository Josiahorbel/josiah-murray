import Image from "next/image";
import Link from "next/link";
import { Cta, CtaRow } from "@/components/Cta";
import type { Project } from "@/lib/cms";

function youtubeEmbedId(url: string) {
  if (!url) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "") || null;
    }
    return parsed.searchParams.get("v");
  } catch {
    return null;
  }
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  const videoIds = project.youtubeUrls
    .map((url) => youtubeEmbedId(url))
    .filter((id): id is string => Boolean(id));

  return (
    <article className="project-case">
      <header className="project-case-hero">
        <p className="project-case-meta">
          {project.client} · {project.location} · {project.year}
        </p>
        <h1>{project.name}</h1>
        <p className="project-case-description">{project.description}</p>
        <CtaRow align="center" />
      </header>

      <section className="project-case-milestones" aria-labelledby="key-milestones">
        <h2 id="key-milestones">key milestones</h2>
        <div className="project-milestone-grid">
          {project.milestones.map((item) => (
            <article key={item.title} className="project-milestone-card">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-case-video" aria-label="project film">
        {videoIds.length > 0 ? (
          <div
            className={`project-video-grid${videoIds.length > 1 ? " is-multi" : ""}`}
          >
            {videoIds.map((id, index) => (
              <div key={id} className="project-video-frame">
                <iframe
                  src={`https://www.youtube.com/embed/${id}`}
                  title={`${project.name} film ${index + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : project.thumbnail ? (
          <div className="project-video-frame is-coming-soon" aria-label="Video coming soon">
            <Image
              src={project.thumbnail}
              alt=""
              fill
              sizes="(max-width: 860px) 100vw, 960px"
              style={{ objectFit: "cover" }}
              className="project-video-coming-thumb"
            />
            <span className="project-play" aria-hidden="true">
              <span className="project-play-icon" />
            </span>
            <p className="project-video-coming-label">COMING SOON</p>
          </div>
        ) : (
          <div className="project-video-frame is-placeholder">
            <p>youtube link coming soon</p>
          </div>
        )}
        {project.gallery.length > 0 ? (
          <CtaRow align="center">
            <Cta tone="yellow" />
          </CtaRow>
        ) : null}
      </section>

      {project.gallery.length > 0 ? (
        <section className="project-case-gallery" aria-labelledby="project-stills">
          <h2 id="project-stills">stills</h2>
          <div className="project-still-grid">
            {project.gallery.map((src, index) => (
              <figure key={src} className="project-still">
                <Image
                  src={src}
                  alt={`${project.name} still ${index + 1}`}
                  fill
                  sizes="(max-width: 860px) 46vw, 30vw"
                  style={{ objectFit: "cover" }}
                />
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <CtaRow
        align="center"
        className={project.gallery.length > 0 ? "is-end" : "is-flush"}
      >
        <Cta />
        <Cta action="book" tone="purple" />
      </CtaRow>

      <Link className="back" href="/gallery">
        ← gallery
      </Link>
    </article>
  );
}
