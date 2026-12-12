"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULT_SRC = "/videos/showreel.mp4";
const MOBILE_SRC = "/videos/showreel-mobile.mp4";
const DEFAULT_POSTER = "/images/showreel-poster.webp";
const POSTER_FALLBACK = "/images/showreel-poster.jpg";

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
  // Prefer the light poster for first paint / LCP; upgrade to video after probe.
  const [hasVideo, setHasVideo] = useState(false);
  const [preferMobile, setPreferMobile] = useState(false);
  const isDefaultShowreel = src === DEFAULT_SRC;
  const activeSrc =
    isDefaultShowreel && preferMobile ? MOBILE_SRC : src;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const sync = () => setPreferMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let active = true;
    fetch(activeSrc, { method: "HEAD" })
      .then((res) => {
        if (active) setHasVideo(res.ok);
      })
      .catch(() => {
        if (active) setHasVideo(false);
      });
    return () => {
      active = false;
    };
  }, [activeSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.pause();
      return;
    }

    const play = () => {
      video.play().catch(() => undefined);
    };

    if (preferMobile) {
      const w = window as Window & {
        requestIdleCallback?: (
          callback: IdleRequestCallback,
          options?: IdleRequestOptions,
        ) => number;
        cancelIdleCallback?: (handle: number) => void;
      };
      if (typeof w.requestIdleCallback === "function") {
        const idle = w.requestIdleCallback(play, { timeout: 1800 });
        return () => w.cancelIdleCallback?.(idle);
      }
      const timeout = window.setTimeout(play, 600);
      return () => window.clearTimeout(timeout);
    }

    play();
  }, [hasVideo, activeSrc, preferMobile]);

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
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
          preload={preferMobile ? "none" : "metadata"}
          poster={poster}
          aria-label={label}
          tabIndex={-1}
          onContextMenu={(event) => event.preventDefault()}
          onError={() => setHasVideo(false)}
        >
          <source src={activeSrc} type="video/mp4" />
        </video>
      ) : (
        <picture>
          <source srcSet={poster} type="image/webp" />
          <img
            className="hero-reel-media"
            src={POSTER_FALLBACK}
            alt="Showreel still from Josiah Murray’s West Yorkshire videography work"
            width={1962}
            height={1310}
            decoding="async"
            fetchPriority="high"
          />
        </picture>
      )}
      <div className="hero-veil" aria-hidden="true" />
    </div>
  );
}
