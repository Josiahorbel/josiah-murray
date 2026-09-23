import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        videographer · {site.locations.join(" · ").toLowerCase()}
      </p>
      <p>
        <Link href="/book">book a meeting</Link>
        {"  /  "}
        <Link href="/contact">ask a question</Link>
      </p>
      <p>© 2026</p>
    </footer>
  );
}
