"use client";

import { useEffect, useRef, useState } from "react";

const SHOWREEL_SRC = "/videos/showreel.mp4";
const POSTER = "/images/showreel-poster.png";

export function Showreel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SHOWREEL_SRC, { method: "HEAD" })
      .then((res) => {
        if (active) setHasVideo(res.ok);
      })
      .catch(() => {
        if (active) setHasVideo(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.pause();
      return;
    }
    video.play().catch(() => undefined);
  }, [hasVideo]);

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
          poster={POSTER}
          aria-label="Showreel"
          onError={() => setHasVideo(false)}
        >
          <source src={SHOWREEL_SRC} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="hero-reel-media"
          src={POSTER}
          alt=""
        />
      )}
      <div className="hero-veil" aria-hidden="true" />
    </div>
  );
}
