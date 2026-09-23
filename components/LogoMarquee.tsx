import Image from "next/image";

const logos = [
  { src: "/images/logos/acu.png", alt: "ACU" },
  { src: "/images/logos/aml-sorted.png", alt: "AML Sorted" },
  { src: "/images/logos/bozu-prep.png", alt: "Bozu Prep" },
  { src: "/images/logos/bpm-sfx.png", alt: "BPM SFX" },
  { src: "/images/logos/caroucell.png", alt: "Caroucell" },
  { src: "/images/logos/electoral-commission.png", alt: "Electoral Commission" },
  { src: "/images/logos/mappin-and-webb.png", alt: "Mappin & Webb" },
  { src: "/images/logos/mayfield-trust.png", alt: "Mayfield Trust" },
  { src: "/images/logos/mccann.png", alt: "McCann" },
  { src: "/images/logos/natwest.png", alt: "NatWest" },
  { src: "/images/logos/noas-place.png", alt: "Noa's Place" },
  { src: "/images/logos/northern-outpost.png", alt: "Northern Outpost" },
  { src: "/images/logos/salford-business-school.png", alt: "Salford Business School" },
  { src: "/images/logos/the-tutor-trust.png", alt: "The Tutor Trust" },
  { src: "/images/logos/thunderhawk.png", alt: "Thunderhawk" },
  { src: "/images/logos/version3.png", alt: "Version3" },
] as const;

function LogoSet({ muted = false }: { muted?: boolean }) {
  return (
    <ul className="logo-marquee-set" aria-hidden={muted || undefined}>
      {logos.map((logo) => (
        <li key={`${muted ? "dup-" : ""}${logo.src}`}>
          <Image
            src={logo.src}
            alt={muted ? "" : logo.alt}
            width={180}
            height={64}
            className="logo-marquee-img"
          />
        </li>
      ))}
    </ul>
  );
}

export function LogoMarquee() {
  return (
    <div className="logo-marquee" aria-label="Clients and partners">
      <div className="logo-marquee-viewport">
        <div className="logo-marquee-track">
          <LogoSet />
          <LogoSet muted />
        </div>
      </div>
    </div>
  );
}
