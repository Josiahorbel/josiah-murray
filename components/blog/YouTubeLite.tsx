"use client";

import Image from "next/image";
import { useId, useState } from "react";
import {
  youtubeThumbnailUrl,
  videoEmbedSrc,
  type YouTubeVideo,
} from "@/sanity/lib/video";

type YouTubeLiteProps = {
  video: YouTubeVideo;
  title: string;
  className?: string;
  priority?: boolean;
};

export function YouTubeLite({
  video,
  title,
  className,
  priority = false,
}: YouTubeLiteProps) {
  const [playing, setPlaying] = useState(false);
  const labelId = useId();
  const poster = youtubeThumbnailUrl(video.id, "hqdefault");
  const embed = `${videoEmbedSrc(video)}?autoplay=1&rel=0`;

  return (
    <div className={`yt-lite${className ? ` ${className}` : ""}`}>
      {playing ? (
        <iframe
          src={embed}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="yt-lite-button"
          onClick={() => setPlaying(true)}
          aria-labelledby={labelId}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 46rem"
            className="yt-lite-poster"
            priority={priority}
          />
          <span className="yt-lite-veil" aria-hidden="true" />
          <span className="yt-lite-play" aria-hidden="true">
            <span className="yt-lite-play-icon" />
          </span>
          <span id={labelId} className="sr-only">
            Play video: {title}
          </span>
        </button>
      )}
    </div>
  );
}
