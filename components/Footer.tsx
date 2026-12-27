import Link from "next/link";
import { Fragment } from "react";
import { locationPath, locations } from "@/lib/locations";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-links">
        <p>
          <Link href="/blog">blog</Link>
          {"  /  "}
          <Link href="/book">book a meeting</Link>
          {"  /  "}
          <Link href="/book#ask-a-question">ask a question</Link>
        </p>
        <nav className="site-footer-areas" aria-label="Areas I film in">
          {locations.map((location, index) => (
            <Fragment key={location.slug}>
              {index > 0 ? "  /  " : null}
              <Link href={locationPath(location.slug)}>
                {location.name.toLowerCase()}
              </Link>
            </Fragment>
          ))}
        </nav>
        <p className="site-footer-social">
          <a href={site.instagram} rel="me noopener noreferrer" target="_blank">
            Instagram
          </a>
          {"  /  "}
          <a href={site.linkedin} rel="me noopener noreferrer" target="_blank">
            LinkedIn
          </a>
        </p>
      </div>
      <p>© 2026</p>
    </footer>
  );
}
