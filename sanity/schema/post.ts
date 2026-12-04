import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineArrayMember, defineField, defineType } from "@sanity/types";
import { apiVersion } from "../env";
import { parseYouTubeUrl } from "../lib/video";

export const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      description: "Used in the post address. Generated from the title.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule.required().custom(async (slug, context) => {
          const current = slug?.current;
          if (!current) return true;
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(current)) {
            return "Use lowercase letters, numbers, and hyphens.";
          }

          const client = context.getClient({ apiVersion });
          const id = context.document?._id?.replace(/^drafts\./, "");
          const existing = await client.fetch<number>(
            `count(*[_type == "post" && slug.current == $slug && !(_id in [$id, "drafts." + $id])])`,
            { slug: current, id },
          );
          return existing === 0 || "Another post already uses this slug.";
        }),
    }),
    defineField({
      name: "youtubeUrl",
      title: "Featured YouTube video",
      type: "url",
      group: "content",
      description:
        "Optional. Paste a youtube.com/watch, youtu.be or youtube.com/shorts link when this post goes with a video.",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true;
          return parseYouTubeUrl(value)
            ? true
            : "Use a YouTube link (youtube.com/watch, youtu.be or youtube.com/shorts).";
        }),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      group: "content",
      description: "A short summary for the blog list and search results.",
      validation: (rule) => [
        rule.required(),
        rule
          .max(220)
          .warning("Keep the excerpt short enough to scan in the blog list."),
      ],
    }),
    defineField({
      name: "mainImage",
      title: "Main image",
      type: "image",
      group: "content",
      description:
        "Optional when a YouTube video is set. Used at the top of text-only posts, and as the card image when present.",
      options: { hotspot: true },
      validation: (rule) =>
        rule.custom((value, context) => {
          const youtubeUrl = (
            context.document as { youtubeUrl?: string | null } | undefined
          )?.youtubeUrl;
          if (parseYouTubeUrl(youtubeUrl)) return true;
          const asset = (value as { asset?: unknown } | undefined)?.asset;
          return asset
            ? true
            : "Add a main image, or set a Featured YouTube video instead.";
        }),
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          description: "Required whenever this image is set.",
          validation: (rule) =>
            rule.custom((value, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              if (!parent?.asset) return true;
              return value?.trim()
                ? true
                : "Add alt text that describes the picture.";
            }),
        }),
      ],
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      group: "content",
      initialValue: "Josiah Murray",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      group: "content",
      description: "The post appears on the site once this time has passed.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      validation: (rule) => [
        rule.unique(),
        rule.max(8).warning("A handful of tags is easier to scan than a long list."),
      ],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "blockContent",
      group: "content",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Published, newest",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      publishedAt: "publishedAt",
    },
    prepare({ title, media, publishedAt }) {
      const subtitle = publishedAt
        ? new Date(publishedAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "No publish date";
      return { title, media, subtitle };
    },
  },
});
