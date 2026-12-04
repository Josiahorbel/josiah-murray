import Link from "next/link";
import { HandDrawnV } from "@/components/HandDrawnV";

export default function NotFound() {
  return (
    <section className="page-shell">
      <h1 className="heading-with-v">
        <HandDrawnV direction="right" />
        <span>not found</span>
      </h1>
      <p className="lede">that page isn&apos;t here. try the gallery or home.</p>
      <Link className="back" href="/">
        ← home
      </Link>
    </section>
  );
}
