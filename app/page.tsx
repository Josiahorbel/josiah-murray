import { About } from "@/components/home/About";
import { Faq } from "@/components/home/Faq";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { HomeProjects } from "@/components/home/HomeProjects";
import { Milestones } from "@/components/home/Milestones";
import { getFeaturedProjects, getProject } from "@/lib/cms";

export const revalidate = 60;

const HOME_PROJECT_SLUGS = [
  "noas-place",
  "unmasked-mental-health",
  "salford-business-school",
] as const;

export default async function HomePage() {
  const featured = await getFeaturedProjects();
  const homeProjects = (
    await Promise.all(HOME_PROJECT_SLUGS.map((slug) => getProject(slug)))
  ).filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <>
      <Hero />
      <HomeProjects projects={homeProjects} />
      <About />
      <Faq />
      <FeaturedWork projects={featured} />
      <Milestones />
    </>
  );
}
