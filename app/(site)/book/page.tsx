import type { Metadata } from "next";
import Link from "next/link";
import { BookQuestions, type FaqGroup } from "@/components/book/BookQuestions";
import { BookingForm } from "@/components/BookingForm";
import { HandDrawnV } from "@/components/HandDrawnV";
import { faqs } from "@/lib/faqs";
import { locations } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";

const faqGroups: FaqGroup[] = [
  { label: "General", items: faqs },
  ...locations.map((location) => ({
    label: location.name,
    items: location.faq.items,
  })),
];

export const metadata: Metadata = pageMetadata({
  title: "Book an introduction",
  description:
    "Book a 30-minute introduction call with Josiah Murray, videographer and DoP based in West Yorkshire.",
  path: "/book",
});

export default function BookPage() {
  return (
    <section id="book-a-call" className="book-flow-section">
      <Link href="/" className="book-flow-home">
        <HandDrawnV direction="left" />
        back to website
      </Link>
      <BookingForm />
      <BookQuestions groups={faqGroups} />
    </section>
  );
}
