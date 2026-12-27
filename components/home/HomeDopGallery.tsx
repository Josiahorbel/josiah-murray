import { Cta, CtaRow } from "@/components/Cta";
import { HeadingText } from "@/components/locations/RichText";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

const previews = [
  { src: "/images/dop/03.webp", alt: "DoP screen cap: runner in an orange corridor" },
  { src: "/images/dop/13.webp", alt: "DoP screen cap: product shot of a snack box" },
  { src: "/images/dop/29.webp", alt: "DoP screen cap: interview in an office" },
] as const;

export function HomeDopGallery({ copy }: { copy?: LocationPage["dop"] }) {
  return (
    <Reveal as="section" className="home-dop" variant="fade-up">
      <h2>{copy ? <HeadingText text={copy.title} /> : "my DoP gallery"}</h2>
      <p className="home-dop-sub">
        {copy?.subtitle ?? "explore screencaps of my DoP work"}
      </p>
      <ul className="home-dop-previews">
        {(copy?.previews ?? previews).map((item) => (
          <li key={item.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.alt}
              width={960}
              height={505}
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
      <CtaRow className="is-flush">
        {/* Only link on the site that opens in a new tab. */}
        <a
          className="btn"
          href="/services/short-films-documentaries#dop-gallery"
          target="_blank"
          rel="noopener"
        >
          {copy?.moreLabel ?? "explore more"}
        </a>
        {copy ? (
          <Cta action={copy.cta.action} tone={copy.cta.tone} />
        ) : (
          <Cta tone="yellow" />
        )}
      </CtaRow>
    </Reveal>
  );
}
