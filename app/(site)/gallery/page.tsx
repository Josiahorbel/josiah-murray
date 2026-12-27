import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Cta, CtaRow } from "@/components/Cta";
import { HandDrawnV } from "@/components/HandDrawnV";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/lib/motion";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Selected films by Josiah Murray, Halifax videographer and DoP, across Bradford, Leeds, Calderdale and Manchester.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const projects = await getProjects();
  const groups: (typeof projects)[] = [];
  for (let start = 0; start < projects.length; start += 6) {
    groups.push(projects.slice(start, start + 6));
  }

  return (
    <Reveal as="section" className="page-shell" variant="fade-up">
      <h1 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>gallery</span>
      </h1>
      <p className="lede">
        films made from{" "}
        <Link href="/videographer/halifax">halifax</Link> and nearby, including
        commercials, charity documentaries and narrative work across bradford,{" "}
        <Link href="/videographer/leeds">leeds</Link> and calderdale.
      </p>
      <CtaRow className="is-intro" />
      {groups.map((group, groupIndex) => (
        <Fragment key={groupIndex}>
          {groupIndex > 0 ? (
            <CtaRow className="is-break">
              <Cta tone="yellow" />
            </CtaRow>
          ) : null}
          <div className="gallery-grid">
            {group.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={groupIndex * 6 + index}
                sizes="gallery"
              />
            ))}
          </div>
        </Fragment>
      ))}
      <CtaRow className="is-end">
        <Cta />
        <Cta action="book" tone="purple" />
      </CtaRow>
    </Reveal>
  );
}
