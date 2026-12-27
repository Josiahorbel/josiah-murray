import Link from "next/link";
import { Cta, CtaRow } from "@/components/Cta";
import { Reveal } from "@/lib/motion";

/** Files in /public/images/dop, numbered in the order they were uploaded. */
const COUNT = 45;

const frames = Array.from({ length: COUNT }, (_, index) => {
  const n = String(index + 1).padStart(2, "0");
  return { src: `/images/dop/${n}.webp`, label: `DoP screen cap ${n}` };
});

export function DopImageGallery() {
  return (
    <Reveal
      as="section"
      id="dop-gallery"
      className="dop-gallery"
      variant="fade-up"
    >
      <h2>DoP image gallery</h2>
      <p className="dop-gallery-intro">
        Screen caps of everything I have shot as a professional director of
        photography.
      </p>
      <ul className="dop-gallery-grid">
        {frames.map((frame, index) => (
          <li key={frame.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={frame.src}
              alt={frame.label}
              width={960}
              height={505}
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
            />
          </li>
        ))}
      </ul>
      <CtaRow className="dop-gallery-back">
        <Cta />
        <Link className="btn-ghost" href="/">
          back to home
        </Link>
      </CtaRow>
    </Reveal>
  );
}
