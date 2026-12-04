import { defineQuery } from "next-sanity";

const imageFields = `{
  alt,
  caption,
  crop,
  hotspot,
  asset->{
    _id,
    metadata {
      lqip,
      dimensions { width, height }
    }
  }
}`;

export const BLOG_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()]
    | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      publishedAt,
      author,
      tags,
      "categories": categories[]->{
        _id,
        title,
        "slug": slug.current
      },
      mainImage ${imageFields},
      youtubeUrl
    }
`);

export const BLOG_POST_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0]{
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    author,
    tags,
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    },
    mainImage ${imageFields},
    youtubeUrl,
    body[]{
      ...,
      _type == "image" => ${imageFields}
    },
    seo {
      metaTitle,
      metaDescription,
      canonicalUrl,
      noIndex,
      focusKeyword,
      ogImage ${imageFields}
    }
  }
`);

export const BLOG_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()]{
    "slug": slug.current
  }
`);

export const BLOG_SITEMAP_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now() && seo.noIndex != true]{
    "slug": slug.current,
    _updatedAt,
    publishedAt
  }
`);
