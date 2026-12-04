import { About } from "@/components/home/About";
import { ExploreServices } from "@/components/home/ExploreServices";
import { Faq } from "@/components/home/Faq";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { HomeBooking } from "@/components/home/HomeBooking";
import { HomeProjects } from "@/components/home/HomeProjects";
import { LatestUpdates } from "@/components/home/LatestUpdates";
import { Milestones } from "@/components/home/Milestones";
import { WhoAmIFor } from "@/components/home/WhoAmIFor";
import { ServiceTestimonials } from "@/components/services/ServiceTestimonials";
import { getProject } from "@/lib/cms";
import { getBlogPosts } from "@/sanity/lib/posts";

export const revalidate = 60;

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

export default async function HomePage() {
  const [homeProjects, highlighted, blog] = await Promise.all([
    Promise.all(HOME_PROJECT_SLUGS.map((slug) => getProject(slug))),
    Promise.all(HIGHLIGHTED_PROJECT_SLUGS.map((slug) => getProject(slug))),
    getBlogPosts(),
  ]);

  return (
    <>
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
      <HomeBooking />
      <Milestones />
      <LatestUpdates posts={blog.posts} />
      <WhoAmIFor />
    </>
  );
}
