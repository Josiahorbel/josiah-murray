import type { TypedObject } from "@portabletext/types";

export type SanityImage = {
  alt?: string | null;
  caption?: string | null;
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  } | null;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  } | null;
  asset?: {
    _id: string;
    metadata?: {
      lqip?: string | null;
      dimensions?: {
        width: number;
        height: number;
      } | null;
    } | null;
  } | null;
};

export type BlogCategory = {
  _id: string;
  title: string | null;
  slug: string | null;
};

export type BlogPostCard = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: string;
  author: string | null;
  tags: string[] | null;
  categories: BlogCategory[] | null;
  mainImage: SanityImage | null;
  youtubeUrl: string | null;
};

export type BlogPost = BlogPostCard & {
  _updatedAt: string;
  body: TypedObject[] | null;
  seo: {
    metaTitle: string | null;
    metaDescription: string | null;
    canonicalUrl: string | null;
    noIndex: boolean | null;
    focusKeyword: string | null;
    ogImage: SanityImage | null;
  } | null;
};

export type BlogSitemapEntry = {
  slug: string;
  _updatedAt: string;
  publishedAt: string;
};
