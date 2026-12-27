import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/cms";
import { locationPath, locations } from "@/lib/locations";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { getBlogSitemapEntries } from "@/sanity/lib/posts";

/**
 * Next.js 16.2+ emits prerendered /sitemap.xml as a STATIC_FILE on Vercel,
 * so `export const revalidate` is ignored and the file never regenerates
 * (vercel/next.js#99055). Force a dynamic route so published Sanity posts
 * appear without a redeploy.
 */
export const dynamic = "force-dynamic";

/** Static route lastmods — bump when the page copy or structure changes. */
const STATIC_LASTMOD = new Date("2026-12-04T20:00:00.000Z");
const LOCATION_LASTMOD = new Date("2026-12-27T15:00:00.000Z");

const SAMPLE_BLOG_SLUGS = new Set(["channel-launch-first-video"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, blogPosts] = await Promise.all([
    getProjects(),
    getBlogSitemapEntries(),
  ]);

  const indexableProjects = projects.filter((project) => !project.comingSoon);

  return [
    {
      url: site.url,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/about`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/gallery`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${site.url}/blog`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${site.url}/book`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...services.map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...locations.map((location) => ({
      url: `${site.url}${locationPath(location.slug)}`,
      lastModified: LOCATION_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...indexableProjects.map((project) => ({
      url: `${site.url}/gallery/${project.slug}`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogPosts
      .filter((post) => !SAMPLE_BLOG_SLUGS.has(post.slug))
      .map((post) => ({
        url: `${site.url}/blog/${post.slug}`,
        lastModified: post._updatedAt ? new Date(post._updatedAt) : STATIC_LASTMOD,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
