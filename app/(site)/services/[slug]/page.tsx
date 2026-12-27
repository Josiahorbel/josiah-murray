import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookWhereNext } from "@/components/book/BookWhereNext";
import { Hero } from "@/components/home/Hero";
import { DopImageGallery } from "@/components/services/DopImageGallery";
import { ServiceBookCta } from "@/components/services/ServiceBookCta";
import { ServiceGetting } from "@/components/services/ServiceGetting";
import { ServiceShortFilmIntro } from "@/components/services/ServiceShortFilmIntro";
import { ServiceTestimonials } from "@/components/services/ServiceTestimonials";
import { ServiceWorkingWithMe } from "@/components/services/ServiceWorkingWithMe";
import { pageMetadata } from "@/lib/seo";
import { getService, services } from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

const VIDEO_EDITING_SLIDES = [
  {
    src: "/images/services/video-editing/insta-studio-6.webp",
    alt: "Josiah Murray in the Halifax edit studio",
  },
  {
    src: "/images/services/video-editing/working-on-video-editing.webp",
    alt: "Josiah Murray working on a video edit",
  },
  {
    src: "/images/services/video-editing/video-editing.webp",
    alt: "Josiah Murray editing through the studio window",
  },
  {
    src: "/images/services/video-editing/edit-timeline.webp",
    alt: "An edit timeline in DaVinci Resolve",
  },
  {
    src: "/images/services/video-editing/frame-breakdown.webp",
    alt: "A frame breakdown annotating background and light on an interview shot",
  },
] as const;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <div className="service-page" data-soft-reveal>
      <Hero
        title={service.title.toLowerCase()}
        blankMedia={
          slug !== "full-service-videography" &&
          slug !== "short-films-documentaries"
        }
        slideshow={slug === "video-editing" ? VIDEO_EDITING_SLIDES : undefined}
        videoSrc={
          slug === "full-service-videography"
            ? "/videos/videographer-backvideo1.mp4"
            : slug === "short-films-documentaries"
              ? "/videos/short-films-jmv1.mp4"
              : undefined
        }
        roleLabel={
          slug === "short-films-documentaries"
            ? "owner-operator DoP and documentary filmmaker"
            : undefined
        }
        primaryCtaLabel="book a new project"
      />
      {slug === "short-films-documentaries" ? (
        <ServiceShortFilmIntro />
      ) : (
        <ServiceTestimonials />
      )}
      <ServiceGetting slug={slug} />
      <ServiceWorkingWithMe
        {...(slug === "short-films-documentaries"
          ? {
              variant: "documentary" as const,
              imageSrc: "/images/studio/insta-studio-2-2.jpg",
              imageAlt: "Josiah Murray in the studio",
            }
          : {})}
      />
      <ServiceBookCta />
      {slug === "short-films-documentaries" ? <DopImageGallery /> : null}
      <BookWhereNext current={`/services/${slug}`} />
    </div>
  );
}
