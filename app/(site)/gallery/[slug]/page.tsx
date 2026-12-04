import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/gallery/ProjectCaseStudy";
import { JsonLd } from "@/components/JsonLd";
import { getProject, getProjects } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";
import {
  youtubeThumbnailUrl,
  youtubeWatchUrl,
  videoEmbedSrc,
} from "@/sanity/lib/video";

export const revalidate = 60;
/** Unknown slugs 404 through the route tree (with layout + lang), not the empty error shell. */
export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string }>;
};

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

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project" };

  const title = project.seoTitle || project.name;
  const description = project.seoDescription || project.description;
  const ogImage = project.thumbnail || site.defaultOgImage;

  return pageMetadata({
    title,
    description,
    path: `/gallery/${project.slug}`,
    absoluteTitle: true,
    noIndex: Boolean(project.comingSoon),
    ogImage,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const pageUrl = `${site.url}/gallery/${project.slug}`;
  const videoIds = project.youtubeUrls
    .map((url) => youtubeEmbedId(url))
    .filter((id): id is string => Boolean(id));
  const uploadDate = `${project.year}-01-01`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              "@id": `${pageUrl}#work`,
              name: project.name,
              description: project.description,
              creator: { "@id": `${site.url}/#person` },
              contentLocation: project.location,
              dateCreated: project.year,
              url: pageUrl,
              image: project.thumbnail
                ? `${site.url}${project.thumbnail}`
                : undefined,
              video: videoIds.map((id) => ({ "@id": `${pageUrl}#video-${id}` })),
            },
            ...videoIds.map((id) => ({
              "@type": "VideoObject",
              "@id": `${pageUrl}#video-${id}`,
              name: project.name,
              description: project.description,
              thumbnailUrl: [youtubeThumbnailUrl(id, "hqdefault")],
              uploadDate,
              embedUrl: videoEmbedSrc({ provider: "youtube", id }),
              contentUrl: youtubeWatchUrl(id),
              creator: { "@id": `${site.url}/#person` },
            })),
            {
              "@type": "BreadcrumbList",
              "@id": `${pageUrl}#breadcrumbs`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: site.url,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Gallery",
                  item: `${site.url}/gallery`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: project.name,
                  item: pageUrl,
                },
              ],
            },
          ],
        }}
      />
      <Reveal as="div" className="project-case-wrap" variant="fade-up">
        <ProjectCaseStudy project={project} />
      </Reveal>
    </>
  );
}
