import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import { ServiceBookCta } from "@/components/services/ServiceBookCta";
import { ServiceGetting } from "@/components/services/ServiceGetting";
import { ServiceTestimonials } from "@/components/services/ServiceTestimonials";
import { ServiceWorkingWithMe } from "@/components/services/ServiceWorkingWithMe";
import { getService, services } from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: `${service.title} | Videographer West Yorkshire`,
    description: service.summary,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <Hero
        title={service.title.toLowerCase()}
        blankMedia={slug !== "full-service-videography"}
        videoSrc={
          slug === "full-service-videography"
            ? "/videos/videographer-backvideo1.mp4"
            : undefined
        }
        primaryCtaLabel="book a new project"
      />
      <ServiceTestimonials />
      <ServiceGetting slug={slug} />
      <ServiceWorkingWithMe />
      <ServiceBookCta />
    </>
  );
}
