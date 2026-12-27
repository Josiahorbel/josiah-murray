import { Cta, CtaRow, CtaSet } from "@/components/Cta";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/cms";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

const HOME_META: Record<string, { year: string; blurb: string }> = {
  "noas-place": {
    year: "2025",
    blurb:
      "A documentary for Noa's Place: patient, trusted filmmaking across Calderdale.",
  },
  "unmasked-mental-health": {
    year: "2026",
    blurb:
      "Long-form documentary work with Unmasked Mental Health: stories that need space to breathe.",
  },
  "salford-business-school": {
    year: "2025",
    blurb:
      "University of Salford Business School films: campus, community and clear storytelling.",
  },
};

export function HomeProjects({
  projects,
  copy,
}: {
  projects: Project[];
  copy?: LocationPage["projects"];
}) {
  const star = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="hand-drawn-star"
      src="/images/icons/featured-star.webp"
      alt=""
      width={22}
      height={22}
      decoding="async"
      aria-hidden="true"
    />
  );
  const title = copy?.title.trim() ?? "featured projects";
  const split = title.lastIndexOf(" ") + 1;

  return (
    <Reveal as="section" className="home-projects" variant="fade-up">
      <h2 className="heading-with-v home-projects-title">
        {copy ? (
          <>
            <span>{title.slice(0, split)}</span>
            <span className="home-projects-title-end">
              {title.slice(split)}
              {star}
            </span>
          </>
        ) : (
          <>
            <span>{title}</span>
            {star}
          </>
        )}
      </h2>
      <div className="home-projects-grid">
        {projects.map((project, index) => {
          const meta = copy ? undefined : HOME_META[project.slug];
          const pick = copy?.picks.find((item) => item.slug === project.slug);
          return (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              year={meta?.year}
              blurb={pick?.blurb ?? meta?.blurb}
            />
          );
        })}
      </div>
      {copy ? (
        <CtaSet group={copy.cta} />
      ) : (
        <CtaRow>
          <Cta />
          <Cta action="book" tone="yellow" />
        </CtaRow>
      )}
    </Reveal>
  );
}
