import {
  PortableText,
  type PortableTextComponents,
} from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";
import type { ReactNode } from "react";
import { BlogImage } from "@/components/blog/BlogImage";
import type { SanityImage } from "@/sanity/lib/types";
import { parseVideoUrl, videoEmbedSrc } from "@/sanity/lib/video";

function safeHref(href: string | undefined) {
  if (!href) return null;
  const trimmed = href.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;

  try {
    const url = new URL(trimmed);
    if (["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) {
      return url.toString();
    }
  } catch {
    return null;
  }

  return null;
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    normal: ({ children }) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = safeHref(value?.href);
      if (!href) return <>{children}</>;
      const external = href.startsWith("http");
      return (
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noreferrer noopener" }
            : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: SanityImage & { _key?: string } }) => {
      if (!value?.asset?._id) return null;
      return (
        <figure className="blog-figure">
          <BlogImage
            image={value}
            width={1600}
            sizes="(max-width: 860px) 100vw, 46rem"
            className="blog-figure-img"
          />
          {value.caption ? <figcaption>{value.caption}</figcaption> : null}
        </figure>
      );
    },
    videoEmbed: ({ value }: { value: { url?: string } }) => {
      const video = parseVideoUrl(value?.url);
      if (!video) return null;
      const label = video.provider === "youtube" ? "YouTube" : "Vimeo";
      return (
        <div className="blog-video">
          <iframe
            src={videoEmbedSrc(video)}
            title={`${label} video`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      );
    },
  },
};

type BodyBlock = TypedObject & { style?: string; listItem?: string };

/** Find a clean break near the middle, preferring the start of a heading. */
function midpointBreak(value: BodyBlock[]) {
  if (value.length < 8) return -1;
  const middle = Math.floor(value.length / 2);
  const isSafe = (index: number) => {
    const block = value[index];
    const previous = value[index - 1];
    return !block.listItem && !previous.style?.startsWith("h");
  };

  let fallback = -1;
  for (let offset = 0; offset < value.length / 4; offset += 1) {
    for (const index of [middle + offset, middle - offset]) {
      if (index < 3 || index > value.length - 3 || !isSafe(index)) continue;
      if (value[index].style?.startsWith("h")) return index;
      if (fallback === -1) fallback = index;
    }
  }
  return fallback;
}

export function PortableBody({
  value,
  midpoint,
}: {
  value: TypedObject[] | null;
  midpoint?: ReactNode;
}) {
  if (!value?.length) return null;

  const split = midpoint ? midpointBreak(value) : -1;
  if (split > 0) {
    return (
      <>
        <div className="blog-prose">
          <PortableText value={value.slice(0, split)} components={components} />
        </div>
        {midpoint}
        <div className="blog-prose">
          <PortableText value={value.slice(split)} components={components} />
        </div>
      </>
    );
  }

  return (
    <div className="blog-prose">
      <PortableText value={value} components={components} />
    </div>
  );
}
