"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HandDrawnPlus } from "@/components/HandDrawnPlus";
import { TypeIn } from "@/components/TypeIn";
import { services } from "@/lib/services";

const links = [
  { href: "/about", label: "about" },
  { href: "/gallery", label: "gallery" },
  { href: "/blog", label: "blog" },
];

function MobileActiveIcon() {
  return (
    <picture>
      <source srcSet="/images/icons/camera-icon.webp" type="image/webp" />
      <img
        src="/images/icons/camera-icon.png"
        alt=""
        className="nav-mobile-active-icon"
        width={20}
        height={20}
        decoding="async"
        aria-hidden="true"
      />
    </picture>
  );
}

export function Header() {
  const pathname = usePathname();
  const menuId = useId();
  const [scrolled, setScrolled] = useState(false);
  const [pastMid, setPastMid] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setPastMid(maxScroll > 0 && y >= maxScroll * 0.5);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [pathname]);

  useEffect(() => {
    const reset = window.setTimeout(() => {
      setServicesOpen(false);
      setMobileOpen(false);
      setMobileServicesOpen(false);
      // New route starts at the top — yellow until they scroll into the lower half.
      setPastMid(false);
      setScrolled(false);
    }, 0);
    return () => window.clearTimeout(reset);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const servicesActive = pathname.startsWith("/services");

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${pastMid ? " is-past-mid" : ""}${mobileOpen ? " is-menu-open" : ""}`}
    >
      <div className="site-header-inner">
        <Link href="/" className="wordmark">
          <TypeIn text="josiah murray" as="span" onceVisible={false} />
        </Link>

        <nav className="nav nav-desktop" aria-label="primary">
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
                {servicesOpen ? (
                  "−"
                ) : (
                  <HandDrawnPlus className="hand-drawn-plus" />
                )}
              </span>
            </button>
            <div
              className={`nav-dropdown${servicesOpen ? " is-open" : ""}`}
              role="menu"
              hidden={!servicesOpen}
            >
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  role="menuitem"
                  className="nav-dropdown-link"
                  tabIndex={servicesOpen ? 0 : -1}
                  onClick={() => setServicesOpen(false)}
                >
                  {service.title}
                </Link>
              ))}
            </div>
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

        <button
          type="button"
          className={`nav-burger${mobileOpen ? " is-open" : ""}`}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="nav-burger-line" aria-hidden="true" />
          <span className="nav-burger-line" aria-hidden="true" />
          <span className="nav-burger-line" aria-hidden="true" />
        </button>
      </div>

      <div
        id={menuId}
        className={`nav-mobile-panel${mobileOpen ? " is-open" : ""}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
      >
        <nav className="nav-mobile" aria-label="mobile primary">
          <Link
            href="/"
            className={`nav-mobile-link${pathname === "/" ? " is-active" : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setMobileOpen(false)}
          >
            homepage
            {pathname === "/" ? <MobileActiveIcon /> : null}
          </Link>
          <div className="nav-mobile-group">
            <button
              type="button"
              className={`nav-mobile-link nav-mobile-services${servicesActive ? " is-active" : ""}`}
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((open) => !open)}
            >
              services
              <span className="nav-caret" aria-hidden="true">
                {mobileServicesOpen ? (
                  "−"
                ) : (
                  <HandDrawnPlus className="hand-drawn-plus" />
                )}
              </span>
            </button>
            <div
              className={`nav-mobile-submenu${mobileServicesOpen ? " is-open" : ""}`}
              hidden={!mobileServicesOpen}
            >
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="nav-mobile-sublink"
                  tabIndex={mobileServicesOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          {links.map((link) => {
            const current =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-mobile-link${current ? " is-active" : ""}`}
                aria-current={current ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
                {current ? <MobileActiveIcon /> : null}
              </Link>
            );
          })}
          <Link
            href="/book"
            className={`nav-mobile-link nav-mobile-book${pathname.startsWith("/book") ? " is-active" : ""}`}
            aria-current={pathname.startsWith("/book") ? "page" : undefined}
            onClick={() => setMobileOpen(false)}
          >
            book now
          </Link>
        </nav>
      </div>
    </header>
  );
}
