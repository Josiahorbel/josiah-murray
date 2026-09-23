import Image from "next/image";
import Link from "next/link";
import { Showreel } from "@/components/home/Showreel";
import { TypeIn } from "@/components/TypeIn";
import { Reveal } from "@/lib/motion";

export function Hero() {
  return (
    <Reveal as="section" className="hero">
      <div className="hero-stage">
        <div className="hero-copy">
          <TypeIn
            as="p"
            className="hero-kicker"
            text="videographer, west yorkshire"
            onceVisible={false}
          />
          <TypeIn
            as="h1"
            onceVisible={false}
            minDuration={1.55}
            maxDuration={2.4}
            segments={[
              { text: "hello, i'm " },
              { text: "josiah.", className: "hero-mark" },
            ]}
          />
          <Link href="/about" className="hero-pronounce">
            <span className="hero-pronounce-photo">
              <Image
                src="/images/about/holding-up-video-camera.jpg"
                alt=""
                width={44}
                height={44}
              />
            </span>
            <span className="hero-pronounce-copy">
              <span className="hero-pronounce-primary">
                it&apos;s pronounced &lsquo;joe-siah&rsquo;
              </span>
              <span className="hero-pronounce-secondary">
                learn more about me
              </span>
            </span>
          </Link>
        </div>
        <Showreel />
      </div>
      <div className="hero-actions">
        <Link className="btn" href="/book">
          book an introduction
        </Link>
        <Link className="btn-ghost" href="/contact">
          ask a question
        </Link>
      </div>
    </Reveal>
  );
}
