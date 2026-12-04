import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { LogoMarquee } from "@/components/LogoMarquee";
import { SmoothScroll } from "@/lib/motion";
import { personJsonLd } from "@/lib/site";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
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
    </>
  );
}
