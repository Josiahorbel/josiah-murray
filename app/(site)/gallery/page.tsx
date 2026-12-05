import type { Metadata } from "next";
import { HandDrawnV } from "@/components/HandDrawnV";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/lib/motion";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "Selected films by Josiah Murray, videographer and DoP working across Halifax, Bradford, Leeds and Calderdale.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const projects = await getProjects();

  return (
    <Reveal as="section" className="page-shell" variant="fade-up">
      <h1 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>gallery</span>
      </h1>
      <p className="lede">
        films made in west yorkshire and nearby, including commercials, charity
        documentaries and narrative work across halifax, bradford, leeds and
        calderdale.
      </p>
      <div className="gallery-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            sizes="gallery"
          />
        ))}
      </div>
    </Reveal>
  );
}
