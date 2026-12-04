import { cache } from "react";
import {
  BLOG_POST_QUERY,
  BLOG_POSTS_QUERY,
  BLOG_SITEMAP_QUERY,
  BLOG_SLUGS_QUERY,
} from "./queries";
import { sanityFetch } from "./fetch";
import type { BlogPost, BlogPostCard, BlogSitemapEntry } from "./types";

export const getBlogPosts = cache(async (): Promise<{
  posts: BlogPostCard[];
  error: boolean;
}> => {
  try {
    const posts = await sanityFetch<BlogPostCard[]>({
      query: BLOG_POSTS_QUERY,
      tags: ["post", "category"],
    });
    return { posts: posts ?? [], error: false };
  } catch (error) {
    console.error("Failed to load blog posts", error);
    return { posts: [], error: true };
  }
});

export const getBlogPost = cache(async (slug: string): Promise<BlogPost | null> => {
  return sanityFetch<BlogPost | null>({
    query: BLOG_POST_QUERY,
    params: { slug },
    tags: ["post", `post:${slug}`, "category"],
  });
});

export async function getBlogSlugs(): Promise<string[]> {
  try {
    const slugs = await sanityFetch<Array<{ slug: string }>>({
      query: BLOG_SLUGS_QUERY,
      tags: ["post"],
    });
    return (slugs ?? []).map((entry) => entry.slug).filter(Boolean);
  } catch (error) {
    console.error("Failed to load blog slugs", error);
    return [];
  }
}

export async function getBlogSitemapEntries(): Promise<BlogSitemapEntry[]> {
  try {
    const entries = await sanityFetch<BlogSitemapEntry[]>({
      query: BLOG_SITEMAP_QUERY,
      tags: ["post"],
    });
    return entries ?? [];
  } catch (error) {
    console.error("Failed to load blog sitemap entries", error);
    return [];
  }
}
