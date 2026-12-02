import Link from "next/link";
import { Reveal } from "@/lib/motion";

export function ServiceBookCta() {
  return (
    <Reveal as="section" className="service-book-cta">
      <div className="service-book-cta-frame">
        <Link className="btn" href="/book">
          book now
        </Link>
      </div>
    </Reveal>
  );
}
