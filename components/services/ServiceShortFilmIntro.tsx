import { CtaRow } from "@/components/Cta";
import { Reveal } from "@/lib/motion";

const photos = [
  {
    src: "/images/services/shortfilmdoc/dsc03971.jpg",
    alt: "Behind the scenes on a short film shoot",
    side: "left" as const,
  },
  {
    src: "/images/services/shortfilmdoc/image00018.jpeg",
    alt: "Owner-operator filmmaker at work in the North",
    side: "center" as const,
  },
  {
    src: "/images/services/shortfilmdoc/screenshot-2025-05-17.png",
    alt: "Documentary still from a short film project",
    side: "right" as const,
  },
];

export function ServiceShortFilmIntro() {
  return (
    <Reveal as="section" className="service-short-intro" variant="fade-up">
      <div className="service-short-intro-inner">
        <div className="service-short-intro-copy">
          <h2>
            Short Film, Commercial and Documentary{" "}
            <span className="keep-case">DoP</span>
          </h2>
          <CtaRow />
        </div>
        <div
          className="service-short-fan"
          aria-label="Short film and documentary stills"
        >
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className={`service-short-fan-frame is-${photo.side}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} />
            </figure>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
