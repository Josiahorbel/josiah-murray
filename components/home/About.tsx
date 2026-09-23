import Link from "next/link";
import { AboutPhotoCycle } from "@/components/home/AboutPhotoCycle";
import { TypeIn } from "@/components/TypeIn";
import { Parallax, Reveal } from "@/lib/motion";

export function About() {
  return (
    <Reveal as="section" className="about">
      <div className="about-copy">
        <TypeIn as="h2" text="> who am I?" />
        <p>
          I&apos;m a Videographer &amp; Director based in the North.
        </p>
        <p>
          I&apos;m 23 with 4+ years in the film industry. I&apos;ve worked on
          projects with clients such as <strong>NatWest</strong>,{" "}
          <strong>The Electoral Commission</strong>, <strong>BPM-SFX</strong>,{" "}
          <strong>Salford University</strong> and many more non-profits and
          businesses around Yorkshire — Halifax, Bradford, Leeds and
          Calderdale.
        </p>
        <Link className="btn" href="/about">
          learn more
        </Link>
      </div>
      <Parallax speed={0.18} className="about-photo">
        <AboutPhotoCycle />
      </Parallax>
    </Reveal>
  );
}
