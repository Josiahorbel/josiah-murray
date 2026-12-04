import Image from "next/image";
import { BlogImage } from "@/components/blog/BlogImage";
import { PlayBadge } from "@/components/blog/PlayBadge";
import { imageUrl } from "@/sanity/lib/image";
import type { SanityImage } from "@/sanity/lib/types";
import {
  parseYouTubeUrl,
  youtubeThumbnailUrl,
} from "@/sanity/lib/video";

type BlogCoverProps = {
  mainImage?: SanityImage | null;
  youtubeUrl?: string | null;
  alt?: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  showPlayBadge?: boolean;
};

export function BlogCover({
  mainImage,
  youtubeUrl,
  alt = "",
  width,
  height,
  sizes,
  className,
  fill = false,
  priority = false,
  showPlayBadge = true,
}: BlogCoverProps) {
  const youtube = parseYouTubeUrl(youtubeUrl);
  const cover = imageUrl(mainImage, width, height);
  const youtubePoster = youtube
    ? youtubeThumbnailUrl(youtube.id, "hqdefault")
    : null;
  const usingYoutubePoster = Boolean(!cover && youtubePoster);
  const hasMedia = Boolean(cover || youtubePoster);

  return (
    <div
      className={`blog-cover${fill ? " is-fill" : ""}${usingYoutubePoster ? " is-youtube" : ""}${className ? ` ${className}` : ""}`}
    >
      {cover ? (
        fill ? (
          <Image
            src={cover.src}
            alt={alt}
            fill
            sizes={sizes}
            className="blog-cover-img"
            priority={priority}
          />
        ) : (
          <BlogImage
            image={mainImage}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            className="blog-cover-img"
            priority={priority}
          />
        )
      ) : youtubePoster ? (
        <Image
          src={youtubePoster}
          alt={alt}
          {...(fill
            ? { fill: true }
            : { width, height })}
          sizes={sizes}
          className="blog-cover-img"
          priority={priority}
        />
      ) : (
        <div className="blog-cover-fallback" aria-hidden="true" />
      )}
      {showPlayBadge && youtube && hasMedia ? <PlayBadge /> : null}
    </div>
  );
}
