"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULT_SRC = "/videos/showreel.mp4";
const DEFAULT_POSTER = "/images/showreel-poster.png";

type ShowreelProps = {
  src?: string;
  poster?: string;
  label?: string;
};

export function Showreel({
  src = DEFAULT_SRC,
  poster = DEFAULT_POSTER,
  label = "Showreel",
}: ShowreelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    let active = true;
    setHasVideo(false);
    fetch(src, { method: "HEAD" })
      .then((res) => {
        if (active) setHasVideo(res.ok);
      })
      .catch(() => {
        if (active) setHasVideo(false);
      });
    return () => {
      active = false;
    };
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.pause();
      return;
    }
    video.play().catch(() => undefined);
  }, [hasVideo, src]);

  return (
    <div className="hero-reel">
      {hasVideo ? (
        <video
          ref={videoRef}
          className="hero-reel-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={label}
          onError={() => setHasVideo(false)}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero-reel-media" src={poster} alt="" />
      )}
      <div className="hero-veil" aria-hidden="true" />
    </div>
  );
}
