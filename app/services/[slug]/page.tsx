import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TypeIn } from "@/components/TypeIn";
import { Reveal } from "@/lib/motion";
import { getService, services } from "@/lib/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: `${service.title} — Videographer West Yorkshire`,
    description: service.summary,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <Reveal as="section" className="page-shell service-page">
      <TypeIn as="p" className="kicker" text="services" onceVisible={false} />
      <h1>&gt; {service.title.toLowerCase()}</h1>
      <p className="lede">{service.summary}</p>
      <p className="service-note">
        this page is a skeleton — full copy, process and example stills will land
        here next. for now, get in touch and we&apos;ll talk through the brief.
      </p>
      <div className="hero-actions">
        <Link className="btn" href="/book">
          book an introduction
        </Link>
        <Link className="btn-ghost" href="/contact">
          ask a question
        </Link>
      </div>
    </Reveal>
  );
}
