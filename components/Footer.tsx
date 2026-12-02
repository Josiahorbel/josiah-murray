import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        <Link href="/book">book a meeting</Link>
        {"  /  "}
        <Link href="/contact">ask a question</Link>
      </p>
      <p>© 2026</p>
    </footer>
  );
}
