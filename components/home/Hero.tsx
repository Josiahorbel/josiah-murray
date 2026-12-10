import Image from "next/image";
import Link from "next/link";
import { HeroSlideshow, type HeroSlide } from "@/components/home/HeroSlideshow";
import { Showreel } from "@/components/home/Showreel";
import { TypeIn } from "@/components/TypeIn";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";

type HeroProps = {
  /** Replaces the default “hello, i'm josiah.” headline */
  title?: string;
  /** Empty 16:9 frame for a future BTS / autoplay clip */
  blankMedia?: boolean;
  /** Custom autoplay reel (homepage showreel used when omitted) */
  videoSrc?: string;
  /** Crossfading image slideshow shown in place of the video */
  slideshow?: readonly HeroSlide[];
  /** Bottom-left overlay on the hero video */
  roleLabel?: string;
  primaryCtaLabel?: string;
};

export function Hero({
  title,
  blankMedia = false,
  videoSrc,
  slideshow,
  roleLabel,
  primaryCtaLabel = "book an introduction",
}: HeroProps) {
  const roleText =
    roleLabel ??
    (!title ? "Videographer & Documentary filmmaker" : undefined);
  return (
    <Reveal as="section" className="hero" variant="none">
      <div className="hero-stage">
        <div className="hero-copy">
          <TypeIn
            as="p"
            className="hero-kicker"
            text="videographer, west yorkshire"
            onceVisible={false}
          />
          {title ? (
            <TypeIn
              as="h1"
              onceVisible={false}
              minDuration={1.55}
              maxDuration={2.4}
              text={title}
            />
          ) : (
            <TypeIn
              as="h1"
              onceVisible={false}
              minDuration={1.55}
              maxDuration={2.4}
              segments={[
                { text: "hello, i'm " },
                { text: "josiah.", className: "hero-mark" },
              ]}
            />
          )}
          <div className="hero-pronounce">
            <Link href="/about" className="hero-pronounce-photo" aria-label="About Josiah">
              <Image
                src="/images/about/holding-up-video-camera.jpg"
                alt=""
                width={44}
                height={44}
              />
            </Link>
            <span className="hero-pronounce-copy">
              <span className="hero-pronounce-primary">
                slots open,{" "}
                <Link href="/book" className="hero-pronounce-book">
                  book now
                </Link>
              </span>
              <Link href="/about" className="hero-pronounce-secondary">
                learn more about me
              </Link>
            </span>
          </div>
        </div>
        {slideshow && slideshow.length > 0 ? (
          <HeroSlideshow slides={slideshow} label="Video editing slideshow" />
        ) : blankMedia && !videoSrc ? (
          <div className="hero-reel hero-reel-blank" aria-hidden="true" />
        ) : (
          <Showreel
            src={videoSrc}
            label={videoSrc ? "Service video" : "Showreel"}
          />
        )}
        {roleText ? (
          <TypeIn
            as="p"
            className="hero-role"
            onceVisible={false}
            minDuration={1.2}
            maxDuration={1.9}
            text={roleText}
          />
        ) : null}
      </div>
      <div className="hero-bar">
        <div className="hero-actions">
          <Link className="btn" href="/book">
            {primaryCtaLabel}
          </Link>
          <Link className="btn-ghost" href="/book#ask-a-question">
            ask a question
          </Link>
        </div>
        <p className="hero-locations" aria-label="Areas served">
          {Array.from(
            { length: Math.ceil(site.locations.length / 3) },
            (_, row) => {
              const chunk = site.locations.slice(row * 3, row * 3 + 3);
              return (
                <span key={chunk.join("-")} className="hero-locations-row">
                  {chunk.map((place) => place.toLowerCase()).join("  /  ")}
                </span>
              );
            },
          )}
        </p>
      </div>
    </Reveal>
  );
}
