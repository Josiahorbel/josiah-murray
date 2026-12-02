"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TypeIn } from "@/components/TypeIn";
import { services } from "@/lib/services";

const links = [
  { href: "/about", label: "about" },
  { href: "/gallery", label: "gallery" },
  { href: "/updates", label: "updates" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const servicesActive = pathname.startsWith("/services");

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header-inner">
        <Link href="/" className="wordmark">
          <TypeIn text="josiah murray" as="span" onceVisible={false} />
        </Link>
        <nav className="nav" aria-label="primary">
          <div className="nav-services" ref={menuRef}>
            <button
              type="button"
              className={`nav-link nav-services-trigger${servicesActive ? " is-active" : ""}`}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              services
              <span className="nav-caret" aria-hidden="true">
                {servicesOpen ? "−" : "+"}
              </span>
            </button>
            {servicesOpen ? (
              <div className="nav-dropdown" role="menu">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    role="menuitem"
                    className="nav-dropdown-link"
                    onClick={() => setServicesOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {links.map((link) => {
            const current =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link${current ? " is-active" : ""}`}
                aria-current={current ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/book"
            className={`nav-link nav-book-now${pathname.startsWith("/book") ? " is-active" : ""}`}
            aria-current={pathname.startsWith("/book") ? "page" : undefined}
          >
            book now
          </Link>
        </nav>
      </div>
    </header>
  );
}
