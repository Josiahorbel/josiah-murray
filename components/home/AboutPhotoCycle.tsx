"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PHOTOS = [
  {
    src: "/images/about/bpm-sfx.jpg",
    alt: "Josiah Murray filming for BPM-SFX in Burnley",
  },
  {
    src: "/images/about/holding-camera.png",
    alt: "Josiah Murray holding a cinema camera",
  },
  {
    src: "/images/about/smiling.jpeg",
    alt: "Josiah Murray smiling while holding a camera on set",
  },
  {
    src: "/images/about/todmorden.jpg",
    alt: "Josiah Murray shooting a commercial in Todmorden",
  },
] as const;

const INTERVAL_MS = 3500;

export function AboutPhotoCycle() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % PHOTOS.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="about-photo-cycle" aria-live="polite">
      {PHOTOS.map((photo, index) => (
        <div
          key={photo.src}
          className={`about-photo-slide${index === active ? " is-active" : ""}`}
        >
          <Image
            src={photo.src}
            alt={index === active ? photo.alt : ""}
            fill
            sizes="(max-width: 860px) 82vw, 480px"
            priority={index === 0}
            style={{ objectFit: "cover", objectPosition: "center 45%" }}
          />
        </div>
      ))}
      <span className="tape tape-winter" aria-hidden="true" />
    </div>
  );
}
