import {
  PortableText,
  type PortableTextComponents,
} from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";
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

export function PortableBody({ value }: { value: TypedObject[] | null }) {
  if (!value?.length) return null;
  return (
    <div className="blog-prose">
      <PortableText value={value} components={components} />
    </div>
  );
}
