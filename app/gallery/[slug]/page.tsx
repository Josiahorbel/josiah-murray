import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/gallery/ProjectCaseStudy";
import { JsonLd } from "@/components/JsonLd";
import { getProject, getProjects } from "@/lib/cms";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.seoTitle || project.name,
    description: project.seoDescription || project.description,
    openGraph: {
      title: project.seoTitle || project.name,
      description: project.seoDescription || project.description,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.description,
          creator: { "@type": "Person", name: site.name },
          contentLocation: project.location,
          dateCreated: project.year,
          url: `${site.url}/gallery/${project.slug}`,
        }}
      />
      <Reveal as="div" className="project-case-wrap" variant="fade-up">
        <ProjectCaseStudy project={project} />
      </Reveal>
    </>
  );
}
