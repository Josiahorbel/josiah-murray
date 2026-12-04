import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  /** Use absolute title (skip layout template). */
  absoluteTitle?: boolean;
  noIndex?: boolean;
  ogImage?: string;
  type?: "website" | "article";
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
  ogImage = site.defaultOgImage,
  type = "website",
}: PageSeoInput): Metadata {
  const canonical = path === "/" ? "/" : path;
  const ogTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      url: canonical,
      title: ogTitle,
      description,
      siteName: site.name,
      locale: "en_GB",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${site.name} — videographer, West Yorkshire`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}
