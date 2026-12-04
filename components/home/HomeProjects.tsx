import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/cms";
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

export function HomeProjects({ projects }: { projects: Project[] }) {
  return (
    <Reveal as="section" className="home-projects" variant="fade-up">
      <h2 className="heading-with-v home-projects-title">
        <span>featured projects</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hand-drawn-star"
          src="/images/icons/featured-star.webp"
          alt=""
          width={22}
          height={22}
          decoding="async"
          aria-hidden="true"
        />
      </h2>
      <div className="home-projects-grid">
        {projects.map((project, index) => {
          const meta = HOME_META[project.slug];
          return (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              year={meta?.year}
              blurb={meta?.blurb}
            />
          );
        })}
      </div>
    </Reveal>
  );
}
