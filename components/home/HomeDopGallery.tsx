import { Reveal } from "@/lib/motion";

const previews = [
  { src: "/images/dop/03.webp", alt: "DoP screen cap: runner in an orange corridor" },
  { src: "/images/dop/13.webp", alt: "DoP screen cap: product shot of a snack box" },
  { src: "/images/dop/29.webp", alt: "DoP screen cap: interview in an office" },
] as const;

export function HomeDopGallery() {
  return (
    <Reveal as="section" className="home-dop" variant="fade-up">
      <h2>my DoP gallery</h2>
      <p className="home-dop-sub">explore screencaps of my DoP work</p>
      <ul className="home-dop-previews">
        {previews.map((item) => (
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
      {/* Only link on the site that opens in a new tab. */}
      <a
        className="btn"
        href="/services/short-films-documentaries#dop-gallery"
        target="_blank"
        rel="noopener"
      >
        explore more
      </a>
    </Reveal>
  );
}
