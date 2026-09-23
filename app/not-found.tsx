import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-shell">
      <h1>&gt; not found</h1>
      <p className="lede">that page isn&apos;t here. try the gallery or home.</p>
      <Link className="back" href="/">
        ← home
      </Link>
    </section>
  );
}
