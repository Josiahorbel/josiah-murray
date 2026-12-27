import Image from "next/image";
import Link from "next/link";
import { Cta, CtaRow, CtaSet } from "@/components/Cta";
import { HandDrawnV } from "@/components/HandDrawnV";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/cms";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

export function FeaturedWork({
  projects,
  copy,
}: {
  projects: Project[];
  copy?: LocationPage["highlights"];
}) {
  return (
    <Reveal as="section" className="featured" variant="fade-up">
      <h2 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>{copy?.title ?? "highlighted work"}</span>
      </h2>
      <div className="featured-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            blurb={copy?.picks.find((item) => item.slug === project.slug)?.blurb}
          />
        ))}
        <article className="featured-gallery-cta">
          <div className="featured-gallery-cta-media">
            <Image
              src="/images/about/gallery-cta-bts.jpg"
              alt="Behind the scenes on a commercial film set"
              fill
              sizes="(max-width: 860px) 92vw, 33vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="featured-gallery-cta-copy">
            <h3>{copy?.galleryTitle ?? "See all my video work"}</h3>
            <Link className="btn" href="/gallery">
              {copy?.galleryLabel ?? "view gallery"}
            </Link>
          </div>
        </article>
      </div>
      {copy ? (
        <CtaSet group={copy.cta} />
      ) : (
        <CtaRow>
          <Cta tone="purple" />
        </CtaRow>
      )}
    </Reveal>
  );
}
