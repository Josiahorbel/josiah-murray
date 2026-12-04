import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        <Link href="/blog">blog</Link>
        {"  /  "}
        <Link href="/book">book a meeting</Link>
        {"  /  "}
        <Link href="/book#ask-a-question">ask a question</Link>
      </p>
      <p>© 2026</p>
    </footer>
  );
}
