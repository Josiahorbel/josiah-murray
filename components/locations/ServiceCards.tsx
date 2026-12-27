import Link from "next/link";
import type { ReactNode } from "react";
import { ctaDetails } from "@/components/Cta";
import { TypeIn } from "@/components/TypeIn";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";
import { services, type Service } from "@/lib/services";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      className="coverage-art"
      viewBox="0 84 240 216"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function CameraArt() {
  return (
    <Art>
      <circle className="coverage-art-far" cx="120" cy="190" r="92" />
      <path className="coverage-art-mid" d="M114 220H126L170 300H158L120 236L82 300H70Z" />
      <rect className="coverage-art-mid" x="116" y="220" width="8" height="80" />
      <rect className="coverage-art-near" x="84" y="128" width="56" height="10" rx="4" />
      <path className="coverage-art-near" d="M92 136H100V150H92ZM124 136H132V150H124Z" />
      <rect className="coverage-art-front" x="62" y="148" width="104" height="70" rx="8" />
      <rect className="coverage-art-near" x="166" y="164" width="26" height="38" />
      <path className="coverage-art-front" d="M190 160L212 150V216L190 206Z" />
      <rect className="coverage-art-cut" x="76" y="162" width="52" height="32" rx="3" />
      <circle className="coverage-art-cut" cx="148" cy="168" r="6" />
      <rect className="coverage-art-cut" x="142" y="184" width="12" height="4" />
      <rect className="coverage-art-cut" x="142" y="194" width="12" height="4" />
      <rect className="coverage-art-mid" x="100" y="218" width="40" height="8" />
    </Art>
  );
}

function EditArt() {
  return (
    <Art>
      <circle className="coverage-art-far" cx="120" cy="190" r="92" />
      <rect className="coverage-art-front" x="36" y="124" width="168" height="120" rx="8" />
      <rect className="coverage-art-cut" x="48" y="136" width="144" height="52" rx="3" />
      <path className="coverage-art-front" d="M110 148L134 162L110 176Z" />
      <g className="coverage-art-cut">
        <rect x="48" y="198" width="44" height="12" rx="2" />
        <rect x="96" y="198" width="60" height="12" rx="2" />
        <rect x="160" y="198" width="32" height="12" rx="2" />
        <rect x="48" y="216" width="70" height="12" rx="2" />
        <rect x="122" y="216" width="50" height="12" rx="2" />
      </g>
      <rect className="coverage-art-mid" x="128" y="192" width="3" height="42" />
      <rect className="coverage-art-near" x="108" y="244" width="24" height="22" />
      <rect className="coverage-art-mid" x="20" y="266" width="200" height="8" rx="2" />
      <path className="coverage-art-mid" d="M34 274H44V300H34ZM196 274H206V300H196Z" />
    </Art>
  );
}

function FilmArt() {
  return (
    <Art>
      <circle className="coverage-art-far" cx="120" cy="190" r="92" />
      <rect className="coverage-art-mid" x="40" y="268" width="160" height="8" rx="4" />
      <rect className="coverage-art-front" x="52" y="168" width="136" height="100" rx="6" />
      <g transform="rotate(-14 52 164)">
        <rect className="coverage-art-near" x="52" y="140" width="136" height="24" rx="3" />
        <path
          className="coverage-art-cut"
          d="M72 140H88L76 164H60ZM106 140H122L110 164H94ZM140 140H156L144 164H128ZM172 140H184L172 164H160Z"
        />
      </g>
      <g className="coverage-art-cut">
        <rect x="64" y="184" width="112" height="3" />
        <rect x="64" y="212" width="112" height="3" />
        <rect x="64" y="240" width="112" height="3" />
        <rect x="118" y="212" width="3" height="30" />
      </g>
    </Art>
  );
}

function ContactArt() {
  return (
    <Art>
      <circle className="coverage-art-far" cx="120" cy="190" r="92" />
      <path
        className="coverage-art-mid"
        d="M110 128H206a10 10 0 0 1 10 10V186a10 10 0 0 1-10 10H188V214L168 196H110a10 10 0 0 1-10-10V138a10 10 0 0 1 10-10Z"
      />
      <path
        className="coverage-art-front"
        d="M40 164H150a12 12 0 0 1 12 12V232a12 12 0 0 1-12 12H84L58 266V244H40a12 12 0 0 1-12-12V176a12 12 0 0 1 12-12Z"
      />
      <g className="coverage-art-cut">
        <circle cx="66" cy="204" r="8" />
        <circle cx="95" cy="204" r="8" />
        <circle cx="124" cy="204" r="8" />
      </g>
    </Art>
  );
}

const serviceArt: Record<Service["slug"], { Art: () => ReactNode; style: string }> = {
  "full-service-videography": { Art: CameraArt, style: "is-halifax" },
  "video-editing": { Art: EditArt, style: "is-leeds" },
  "short-films-documentaries": { Art: FilmArt, style: "is-manchester" },
};

export function ServiceCards({ copy }: { copy: LocationPage["serviceCards"] }) {
  const contact = ctaDetails("contact");

  return (
    <Reveal as="section" className="coverage service-cards" variant="fade-up">
      <h2 className="coverage-title">
        <TypeIn
          as="span"
          text={copy.title}
          minDuration={0.9}
          maxDuration={1.3}
          fitDuration
        />
      </h2>
      <ul className="coverage-grid">
        {services.map((service) => {
          const { Art: ServiceArt, style } = serviceArt[service.slug];
          return (
            <li key={service.slug} className={`coverage-card ${style}`}>
              <ServiceArt />
              <div className="coverage-copy">
                <h3 className="coverage-name">{service.title}</h3>
                <p className="coverage-description">{copy.descriptions[service.slug]}</p>
                <Link
                  className="coverage-link"
                  href={`/services/${service.slug}`}
                  aria-label={`Find out more about ${service.title.toLowerCase()}`}
                >
                  {copy.linkLabel}
                </Link>
              </div>
            </li>
          );
        })}
        <li className="coverage-card is-west-yorkshire is-contact">
          <ContactArt />
          <div className="coverage-copy">
            <h3 className="coverage-name">{copy.contact.title}</h3>
            <p className="coverage-description">{copy.contact.description}</p>
            <Link className="coverage-link" href={contact.href}>
              {contact.label}
            </Link>
          </div>
        </li>
      </ul>
    </Reveal>
  );
}
