import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "@sanity/types";
import { parseVideoUrl } from "../lib/video";

export const videoEmbed = defineType({
  name: "videoEmbed",
  title: "YouTube or Vimeo",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "url",
      title: "Video URL",
      type: "url",
      description: "Paste a YouTube or Vimeo link.",
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return true;
          return parseVideoUrl(value)
            ? true
            : "Use a YouTube or Vimeo link.";
        }),
    }),
  ],
  preview: {
    select: { url: "url" },
    prepare({ url }) {
      const video = parseVideoUrl(url);
      return {
        title: video
          ? `${video.provider === "youtube" ? "YouTube" : "Vimeo"} video`
          : "Video",
        subtitle: url,
      };
    },
  },
});
