import Link from "next/link";
import { Reveal } from "@/lib/motion";
import { services } from "@/lib/services";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  ...services.map((service) => ({
    href: `/services/${service.slug}`,
    label: service.title,
  })),
  { href: "/gallery", label: "Gallery" },
  { href: "/updates", label: "Updates" },
  { href: "/book", label: "Book a call" },
] as const;

export function BookWhereNext() {
  return (
    <Reveal as="section" className="book-where-next" variant="fade-up">
      <div className="book-where-next-inner">
        <div className="book-where-next-copy">
          <h2>Where to next</h2>
          <p>Keep exploring the site, or jump straight into another page.</p>
          <nav className="book-where-next-links" aria-label="Where to next">
            {links.map((link) => (
              <Link key={link.href} className="book-where-next-link" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="book-where-next-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/studio/mayfield-bts-interview.jpg"
            alt="Behind the scenes on a Mayfield brand video shoot"
          />
        </div>
      </div>
    </Reveal>
  );
}
