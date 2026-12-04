import Link from "next/link";
import { AboutPhotoCycle } from "@/components/home/AboutPhotoCycle";
import { HandDrawnV } from "@/components/HandDrawnV";
import { TypeIn } from "@/components/TypeIn";
import { Parallax, Reveal } from "@/lib/motion";

export function About() {
  return (
    <Reveal as="section" className="about">
      <h2 className="about-heading heading-with-v">
        <HandDrawnV direction="right" />
        <TypeIn
          as="span"
          text="4+ years industry experience and counting."
        />
      </h2>
      <Parallax speed={0.18} className="about-photo">
        <AboutPhotoCycle />
      </Parallax>
      <div className="about-copy">
        <p>
          <strong>
            I&apos;m a videographer and documentary filmmaker based in the
            North.
          </strong>
        </p>
        <p>
          I&apos;ve worked in the industry as an owner-operator, production
          company owner, freelance videographer, photographer and
          documentary filmmaker. I&apos;ve worked with clients such as{" "}
          <strong>NatWest</strong>, <strong>the Electoral Commission</strong>,{" "}
          <strong>Salford University</strong>,{" "}
          <strong>countless local charities</strong>, <strong>UKREiiF</strong>{" "}
          and many more. I work across Yorkshire and Manchester, covering
          Halifax, Bradford, Leeds and Calderdale.
        </p>
        <Link className="btn" href="/about">
          learn more
        </Link>
      </div>
    </Reveal>
  );
}
