import type { Metadata } from "next";
import { preload } from "react-dom";
import { About } from "@/components/home/About";
import { CoverageAreas } from "@/components/home/CoverageAreas";
import { ExploreServices } from "@/components/home/ExploreServices";
import { Faq } from "@/components/home/Faq";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { HomeBooking } from "@/components/home/HomeBooking";
import { HomeDopGallery } from "@/components/home/HomeDopGallery";
import { HomeProjects } from "@/components/home/HomeProjects";
import { LatestUpdates } from "@/components/home/LatestUpdates";
import { Milestones } from "@/components/home/Milestones";
import { WhoAmIFor } from "@/components/home/WhoAmIFor";
import { JsonLd } from "@/components/JsonLd";
import { ServiceTestimonials } from "@/components/services/ServiceTestimonials";
import { getProject } from "@/lib/cms";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { getBlogPosts } from "@/sanity/lib/posts";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const HOME_PROJECT_SLUGS = [
  "noas-place",
  "unmasked-mental-health",
  "salford-business-school",
] as const;

const HIGHLIGHTED_PROJECT_SLUGS = [
  "dr-tamers-patient-ball",
  "noas-place",
  "natwest",
  "agency-commissions",
  "bpm-sfx",
] as const;

/** Temporary sample post shipped for layout checks — hide until replaced. */
const SAMPLE_BLOG_SLUGS = new Set(["channel-launch-first-video"]);

export default async function HomePage() {
  preload("/images/showreel-poster.webp", { as: "image", type: "image/webp" });

  const [homeProjects, highlighted, blog] = await Promise.all([
    Promise.all(HOME_PROJECT_SLUGS.map((slug) => getProject(slug))),
    Promise.all(HIGHLIGHTED_PROJECT_SLUGS.map((slug) => getProject(slug))),
    getBlogPosts(),
  ]);

  const posts = blog.posts.filter((post) => !SAMPLE_BLOG_SLUGS.has(post.slug));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${site.url}/#faq`,
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
      <Hero />
      <ExploreServices />
      <ServiceTestimonials showTitle={false} />
      <HomeProjects
        projects={homeProjects.filter(
          (project): project is NonNullable<typeof project> => Boolean(project),
        )}
      />
      <About />
      <Faq />
      <FeaturedWork
        projects={highlighted.filter(
          (project): project is NonNullable<typeof project> => Boolean(project),
        )}
      />
      <CoverageAreas />
      <HomeBooking />
      <Milestones />
      <HomeDopGallery />
      <LatestUpdates posts={posts} />
      <WhoAmIFor />
    </>
  );
}
