import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { LogoMarquee } from "@/components/LogoMarquee";
import { SmoothScroll } from "@/lib/motion";
import { personJsonLd, site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "600"],
  variable: "--font-inter",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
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
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "any" },
      { url: "/brand/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${robotoMono.variable}`}>
      <body>
        <JsonLd data={personJsonLd} />
        <SmoothScroll>
          <a className="skip" href="#main">
            skip to content
          </a>
          <div className="site">
            <Header />
            <LogoMarquee />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
