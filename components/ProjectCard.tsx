import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/cms";

export function ProjectCard({
  project,
  sizes = "featured",
  year,
  blurb,
}: {
  project: Project;
  index?: number;
  sizes?: "featured" | "gallery";
  year?: string;
  blurb?: string;
}) {
  const displayYear = year ?? project.year;
  const displayBlurb = blurb ?? project.description;
  const comingSoon = Boolean(project.comingSoon);
  const title = comingSoon
    ? `${project.name} (coming soon)`
    : project.name;

  const media = (
    <>
      <div className="project-card-media">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={comingSoon ? `${project.name} — coming soon` : project.name}
            fill
            sizes={
              sizes === "gallery"
                ? "(max-width: 860px) 92vw, 30vw"
                : "(max-width: 860px) 92vw, 33vw"
            }
            style={{ objectFit: "cover" }}
          />
        ) : null}
        {comingSoon ? null : (
          <span className="project-play" aria-hidden="true">
            <span className="project-play-icon" />
          </span>
        )}
        <h3 className="project-card-title">{title}</h3>
      </div>
      <p className="project-card-meta">
        <span className="project-card-blurb">{displayBlurb}</span>
        <span className="project-card-year">{displayYear}</span>
      </p>
    </>
  );

  return (
    <article
      className={`project-card-wrap${comingSoon ? " is-coming-soon" : ""}`}
    >
      {comingSoon ? (
        <div
          className={`project-card is-${sizes} is-coming-soon`}
          aria-disabled="true"
        >
          {media}
        </div>
      ) : (
        <Link
          href={`/gallery/${project.slug}`}
          className={`project-card is-${sizes}`}
        >
          {media}
        </Link>
      )}
    </article>
  );
}
