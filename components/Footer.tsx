import Link from "next/link";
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
