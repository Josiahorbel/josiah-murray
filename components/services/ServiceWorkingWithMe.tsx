import { Cta, CtaRow } from "@/components/Cta";
import { Reveal } from "@/lib/motion";

type Point = {
  title: string;
  body: string;
};

const defaultPoints: Point[] = [
  {
    title: "Story first",
    body: "The story is the most important thing. We can make viewers laugh, cry, feel motivated, or get educated. It sits behind the music, the shots, and the voice lines, and it is the key to pushing your project forward.",
  },
  {
    title: "Making sure you're comfortable",
    body: "Sometimes, in front of the camera and the lights, things can feel a little bit intimidating. But as someone who's worked with people of all age ranges and all backgrounds, one thing remains the same. As long as we keep a positive, fun attitude, you will be completely fine.",
  },
  {
    title: "Quality matters",
    body: "There's a big difference between owning a camera and being able to create cinematic images. I've always had a passion for great cinematography. We'll always push for you to get the best image possible, because presentation is extremely important.",
  },
];

const documentaryPoints: Point[] = [
  {
    title: "Camera experience",
    body: "The different camera systems that I'm used to are Red, Canon, Blackmagic, and Sony. I have used the following camera systems: Red Epic Dragon X6K, Red Komodo 6K, Blackmagic Pocket 6K, Sony FX3, Canon C70, and many other DSLR camera systems.",
  },
  {
    title: "Lighting",
    body: "For lighting, I am using five C stands, two 4x4 floppies, two 4x4 bounce boards, an Aputure 300D, Amaran 300C, a matte light floppy 4x2 roll up light, two Amaran 21Xs, and multiple lighting attachments including light domes, lanterns, and fresnels. This kit list has helped me create many of the cinematic interview scenes that you have seen throughout my portfolio.",
  },
  {
    title: "Quality matters",
    body: "There's a big difference between owning a camera and being able to create cinematic images. I've always had a passion for great cinematography. We'll always push for you to get the best image possible, because presentation is extremely important.",
  },
];

type ServiceWorkingWithMeProps = {
  imageSrc?: string;
  imageAlt?: string;
  variant?: "default" | "documentary";
};

export function ServiceWorkingWithMe({
  imageSrc = "/images/studio/working-with-me.jpg",
  imageAlt = "Josiah Murray working at a desk in the studio",
  variant = "default",
}: ServiceWorkingWithMeProps = {}) {
  const points = variant === "documentary" ? documentaryPoints : defaultPoints;

  return (
    <Reveal as="section" className="service-working" variant="slide-left">
      <h2>Working with me</h2>
      <div className="service-working-layout">
        <div className="service-working-media">
          {/* Plain img: next/image optimizer was returning 404/null for this file */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageSrc} alt={imageAlt} />
        </div>
        <div className="service-working-copy">
          <ol className="service-working-points">
            {points.map((point, index) => (
              <li key={point.title}>
                <span className="service-working-index">0{index + 1}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaRow>
            <Cta />
            <Cta action="book" tone="purple" />
          </CtaRow>
        </div>
      </div>
    </Reveal>
  );
}
