import Image from "next/image";
import { CtaSet } from "@/components/Cta";
import { HeadingText, RichText } from "@/components/locations/RichText";
import type { InfoSectionContent } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

export function InfoSection({ content }: { content: InfoSectionContent }) {
  const { title, paragraphs, image, imageSide, tone = "paper", cta } = content;

  return (
    <Reveal
      as="section"
      className={`info-section is-image-${imageSide} is-${tone}`}
      variant="fade-up"
    >
      <div className="info-section-inner">
        <div className="info-section-media">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 860px) 92vw, 520px"
            style={{
              objectFit: "cover",
              objectPosition: image.position ?? "center",
            }}
          />
        </div>
        <div className="info-section-copy">
          <h2>
            <HeadingText text={title} />
          </h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))}
          <CtaSet group={cta} />
        </div>
      </div>
    </Reveal>
  );
}
