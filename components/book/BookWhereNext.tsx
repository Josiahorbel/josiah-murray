import Image from "next/image";
import Link from "next/link";
import { locationPath, locations } from "@/lib/locations";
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
  { href: "/blog", label: "Blog" },
  ...locations.map((location) => ({
    href: locationPath(location.slug),
    label: location.name,
  })),
  { href: "/book", label: "Book a call" },
] as const;

type WhereNextImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const defaultImage: WhereNextImage = {
  src: "/images/studio/mayfield-bts-interview.jpg",
  alt: "Behind the scenes on a Mayfield brand video shoot",
  width: 2048,
  height: 1536,
};

export function BookWhereNext({
  current,
  image = defaultImage,
}: {
  current?: string;
  image?: WhereNextImage;
}) {
  return (
    <Reveal as="section" className="book-where-next" variant="fade-up">
      <div className="book-where-next-inner">
        <div className="book-where-next-copy">
          <h2>Where to next</h2>
          <p>Keep exploring the site, or jump straight into another page.</p>
          <nav className="book-where-next-links" aria-label="Where to next">
            {links.filter((link) => link.href !== current).map((link) => (
              <Link key={link.href} className="book-where-next-link" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="book-where-next-media">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 860px) 92vw, 640px"
          />
        </div>
      </div>
    </Reveal>
  );
}
