import type { Metadata } from "next";
import Link from "next/link";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { CtaRow } from "@/components/Cta";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "About me",
  description:
    "Josiah Murray, videographer and Director of Photography based in Halifax. From freelance beginnings and Version3 to a Dean Clough studio.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="about-page">
      <Reveal as="header" className="about-hero" variant="fade-up">
        <h1>about me</h1>
        <p className="about-hero-lede">
          a short path from first freelance days to a studio at dean clough in{" "}
          <Link href="/videographer/halifax">halifax</Link>. tap a milestone to
          move through it.
        </p>
        <CtaRow align="center" className="is-tight" />
      </Reveal>

      <Reveal as="div" className="about-panel" variant="fade-up">
        <AboutTimeline />
      </Reveal>

      <div className="about-cta">
        <Link className="btn" href="/book">
          book an introduction
        </Link>
        <Link className="btn-ghost" href="/gallery">
          explore gallery
        </Link>
      </div>
    </section>
  );
}
