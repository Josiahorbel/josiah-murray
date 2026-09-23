import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Ask a question — Videographer West Yorkshire",
  description:
    "Send a quick question to Josiah Murray, videographer covering Halifax, Bradford, Leeds and Calderdale.",
};

export default function ContactPage() {
  return (
    <Reveal as="section" className="form-page">
      <div>
        <h1>&gt; ask a question</h1>
        <p className="lede">
          short note, no pitch deck required. if it needs a call,{" "}
          <Link href="/book">book a meeting</Link> instead.
        </p>
      </div>
      <ContactForm />
    </Reveal>
  );
}
