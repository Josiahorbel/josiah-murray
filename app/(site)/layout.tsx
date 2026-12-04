import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: "%s | Josiah Murray",
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: site.defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — videographer, West Yorkshire`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.defaultOgImage],
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteChrome>{children}</SiteChrome>;
}
