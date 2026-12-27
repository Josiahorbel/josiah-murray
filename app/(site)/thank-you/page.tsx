import type { Metadata } from "next";
import { BookWhereNext } from "@/components/book/BookWhereNext";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Thank you",
  description: "Thanks for getting in touch with Josiah Murray.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <div data-soft-reveal>
      <section className="thank-you">
        <div className="book-flow-card thank-you-card">
          <h1 className="book-flow-title">thank you.</h1>
          <p className="book-flow-lede">I&apos;ll get back to you within 24 hours.</p>
        </div>
      </section>
      <BookWhereNext current="/book" />
    </div>
  );
}
