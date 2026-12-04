import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/cms";
import { site } from "@/lib/site";
import { getBlogSitemapEntries } from "@/sanity/lib/posts";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, blogPosts] = await Promise.all([
    getProjects(),
    getPosts(),
    getBlogSitemapEntries(),
  ]);

  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/gallery`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/updates`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/book`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.6 },
    ...projects.map((project) => ({
      url: `${site.url}/gallery/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/updates/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...blogPosts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post._updatedAt ? new Date(post._updatedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
