import Image from "next/image";
import Link from "next/link";
import { ctaDetails } from "@/components/Cta";
import { HeroSlideshow, type HeroSlide } from "@/components/home/HeroSlideshow";
import { Showreel } from "@/components/home/Showreel";
import { TypeIn } from "@/components/TypeIn";
import { locationPath } from "@/lib/locations";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";
import { site } from "@/lib/site";

/** Places in the hero strip that have a dedicated area landing page. */
const HERO_LOCATION_LINKS: Record<string, string> = {
  "West Yorkshire": "west-yorkshire",
  Halifax: "halifax",
  Leeds: "leeds",
  Manchester: "manchester",
};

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
  /** Location landing page copy */
  copy?: LocationPage["hero"];
};

export function Hero({
  title,
  blankMedia = false,
  videoSrc,
  slideshow,
  roleLabel,
  primaryCtaLabel = "book an introduction",
  copy,
}: HeroProps) {
  const roleText =
    copy?.role ??
    roleLabel ??
    (!title ? "Videographer & Documentary filmmaker" : undefined);
  const primary = copy ? ctaDetails(copy.primary.action) : null;
  const secondary = copy ? ctaDetails(copy.secondary.action) : null;
  return (
    <Reveal
      as="section"
      className={`hero${copy ? " is-location" : ""}`}
      variant="none"
    >
      <div className="hero-stage">
        <div className="hero-copy">
          <TypeIn
            as="p"
            className="hero-kicker"
            text={copy?.kicker ?? "videographer, halifax"}
            onceVisible={false}
            {...(copy
              ? { minDuration: 0.8, maxDuration: 1.2, fitDuration: true }
              : {})}
          />
          {copy ? (
            <TypeIn
              as="h1"
              onceVisible={false}
              minDuration={1.1}
              maxDuration={1.5}
              fitDuration
              segments={[
                { text: `${copy.title.trimEnd()}\n` },
                { text: copy.highlight, className: "hero-mark" },
              ]}
            />
          ) : title ? (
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
                {copy?.availability ?? "slots open, "}
                <Link href="/book" className="hero-pronounce-book">
                  {copy?.availabilityLink ?? "book now"}
                </Link>
              </span>
              <Link href="/about" className="hero-pronounce-secondary">
                {copy?.aboutLink ?? "learn more about me"}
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
            minDuration={copy ? 0.8 : 1.2}
            maxDuration={copy ? 1.2 : 1.9}
            fitDuration={Boolean(copy)}
            text={roleText}
          />
        ) : null}
      </div>
      <div className="hero-bar">
        <div className="hero-actions">
          <Link className="btn" href={primary?.href ?? "/book"}>
            {primary?.label ?? primaryCtaLabel}
          </Link>
          <Link
            className="btn-ghost"
            href={secondary?.href ?? "/book#ask-a-question"}
          >
            {secondary?.label ?? "ask a question"}
          </Link>
        </div>
        <p className="hero-locations" aria-label="Areas served">
          {Array.from(
            { length: Math.ceil(site.locations.length / 3) },
            (_, row) => {
              const chunk = site.locations.slice(row * 3, row * 3 + 3);
              return (
                <span key={chunk.join("-")} className="hero-locations-row">
                  {chunk.map((place, index) => {
                    const slug = HERO_LOCATION_LINKS[place];
                    const label = place.toLowerCase();
                    return (
                      <span key={place}>
                        {index > 0 ? "  /  " : null}
                        {slug ? (
                          <Link href={locationPath(slug)}>{label}</Link>
                        ) : (
                          label
                        )}
                      </span>
                    );
                  })}
                </span>
              );
            },
          )}
        </p>
      </div>
    </Reveal>
  );
}
