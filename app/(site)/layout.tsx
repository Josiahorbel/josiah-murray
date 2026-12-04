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
  keywords: [
    "videographer West Yorkshire",
    "videographer Halifax",
    "videographer Bradford",
    "videographer Leeds",
    "videographer Calderdale",
    "Director of Photography West Yorkshire",
    "Josiah Murray",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteChrome>{children}</SiteChrome>;
}
