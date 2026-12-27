import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { preload } from "react-dom";
import { BookWhereNext } from "@/components/book/BookWhereNext";
import { About } from "@/components/home/About";
import { ExploreServices } from "@/components/home/ExploreServices";
import { Faq } from "@/components/home/Faq";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { HomeBooking } from "@/components/home/HomeBooking";
import { HomeDopGallery } from "@/components/home/HomeDopGallery";
import { HomeProjects } from "@/components/home/HomeProjects";
import { LatestUpdates } from "@/components/home/LatestUpdates";
import { WhoAmIFor } from "@/components/home/WhoAmIFor";
import { JsonLd } from "@/components/JsonLd";
import { InfoSection } from "@/components/locations/InfoSection";
import { ServiceCards } from "@/components/locations/ServiceCards";
import { ServiceTestimonials } from "@/components/services/ServiceTestimonials";
import { getProjects, type Project } from "@/lib/cms";
import { getLocation, locationPath, locations } from "@/lib/locations";
import type { LocationSection, ProjectPick } from "@/lib/locations/types";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { getBlogPosts } from "@/sanity/lib/posts";

type Props = {
  params: Promise<{ location: string }>;
};

export const revalidate = 60;
export const dynamicParams = false;

const SAMPLE_BLOG_SLUGS = new Set(["channel-launch-first-video"]);

export function generateStaticParams() {
  return locations.map((location) => ({ location: location.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location: slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();
  return pageMetadata({
    title: location.meta.title,
    description: location.meta.description,
    path: locationPath(location.slug),
  });
}

function pickProjects(all: Project[], picks: ProjectPick[]) {
  return picks
    .map((pick) => all.find((project) => project.slug === pick.slug))
    .filter((project): project is Project => Boolean(project));
}

export default async function LocationLandingPage({ params }: Props) {
  const { location: slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  preload("/images/showreel-poster.webp", { as: "image", type: "image/webp" });

  const [projects, blog] = await Promise.all([getProjects(), getBlogPosts()]);
  const posts = blog.posts.filter((post) => !SAMPLE_BLOG_SLUGS.has(post.slug));
  const pageUrl = `${site.url}${locationPath(location.slug)}`;

  const sections: Record<LocationSection, ReactNode> = {
    services: (
      <ExploreServices
        label={location.services.label}
        initial={location.services.initial}
      />
    ),
    reviews: <ServiceTestimonials copy={location.reviews} />,
    projects: (
      <HomeProjects
        projects={pickProjects(projects, location.projects.picks)}
        copy={location.projects}
      />
    ),
    about: <About copy={location.about} />,
    faq: <Faq copy={location.faq} />,
    highlights: (
      <FeaturedWork
        projects={pickProjects(projects, location.highlights.picks)}
        copy={location.highlights}
      />
    ),
    infoOne: <InfoSection content={location.infoOne} />,
    infoTwo: <InfoSection content={location.infoTwo} />,
    whoFor: <WhoAmIFor copy={location.whoFor} />,
    dop: <HomeDopGallery copy={location.dop} />,
    blog: <LatestUpdates posts={posts} copy={location.blog} />,
    serviceCards: <ServiceCards copy={location.serviceCards} />,
    booking: <HomeBooking copy={location.booking} />,
  };

  return (
    <div className="location-page" data-soft-reveal>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: location.meta.title,
              description: location.meta.description,
              inLanguage: "en-GB",
              isPartOf: { "@id": `${site.url}/#website` },
              about: { "@id": `${pageUrl}#service` },
              breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
            },
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: `Videography in ${location.name}`,
              serviceType: "Videography",
              description: location.meta.description,
              url: pageUrl,
              provider: { "@id": `${site.url}/#business` },
              areaServed: {
                "@type": location.areaType,
                name: location.name,
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: `Video services in ${location.name}`,
                itemListElement: services.map((service) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: service.title,
                    url: `${site.url}/services/${service.slug}`,
                  },
                })),
              },
            },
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
                  name: `Videographer in ${location.name}`,
                  item: pageUrl,
                },
              ],
            },
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: location.faq.items.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ],
        }}
      />
      <Hero copy={location.hero} />
      {location.order.map((section) => (
        <Fragment key={section}>{sections[section]}</Fragment>
      ))}
      <BookWhereNext
        image={
          location.slug === "west-yorkshire"
            ? {
                src: "/images/services/video-editing/insta-studio-6.webp",
                alt: "Josiah Murray in the Halifax edit studio",
                width: 1600,
                height: 1334,
              }
            : undefined
        }
      />
    </div>
  );
}
