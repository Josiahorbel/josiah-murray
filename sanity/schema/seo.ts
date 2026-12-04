import { SearchIcon } from "@sanity/icons/Search";
import { defineField, defineType } from "@sanity/types";

function includesKeyword(
  value: string | undefined,
  keyword: string | undefined,
  label: string,
) {
  const phrase = keyword?.trim();
  if (!value || !phrase) return true;
  if (value.toLowerCase().includes(phrase.toLowerCase())) return true;
  return `Include the focus keyword in the ${label} when you can.`;
}

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  icon: SearchIcon,
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta title",
      type: "string",
      description:
        "About 60 characters. This is the title search engines and social shares use. If you leave it blank, the post title is used.",
      validation: (rule) => [
        rule
          .max(60)
          .warning(
            "Keep the meta title to about 60 characters so it is less likely to be cut off in search results.",
          ),
        rule
          .custom((value, context) => {
            const parent = context.parent as { focusKeyword?: string } | undefined;
            return includesKeyword(value, parent?.focusKeyword, "meta title");
          })
          .warning(),
      ],
    }),
    defineField({
      name: "metaDescription",
      title: "Meta description",
      type: "text",
      rows: 3,
      description:
        "About 155 characters. Shown under the title in search results. If you leave it blank, the excerpt is used.",
      validation: (rule) => [
        rule
          .max(155)
          .warning(
            "Aim for about 155 characters so the description fits a search snippet.",
          ),
        rule
          .custom((value) => {
            if (!value?.trim()) return true;
            if (value.trim().length < 70) {
              return "A bit short. Around 155 characters gives search results more to show.";
            }
            return true;
          })
          .warning(),
        rule
          .custom((value, context) => {
            const parent = context.parent as { focusKeyword?: string } | undefined;
            return includesKeyword(
              value,
              parent?.focusKeyword,
              "meta description",
            );
          })
          .warning(),
      ],
    }),
    defineField({
      name: "ogImage",
      title: "Social image",
      type: "image",
      description:
        "Used when the post is shared. If empty, the main image is used. 1200×630 works well.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          type: "string",
          description: "Describe the image for someone who cannot see it.",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
      description:
        "Optional. Leave blank to use this post’s own address. Only set this when the same piece also lives somewhere else.",
      validation: (rule) =>
        rule.uri({
          scheme: ["https", "http"],
          allowRelative: false,
        }),
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      description:
        "The post still appears on the blog. Search engines are asked not to index it.",
      initialValue: false,
    }),
    defineField({
      name: "focusKeyword",
      title: "Focus keyword",
      type: "string",
      description:
        "The phrase you want this post to be found for. Use it in the title and description.",
      validation: (rule) =>
        rule
          .custom((value) =>
            value?.trim()
              ? true
              : "Add a focus keyword so the title and description stay specific.",
          )
          .warning(),
    }),
  ],
});
