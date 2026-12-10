"use client";
import { BookingLink } from "./booking-link";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { LanguageSwitch } from "@/i18n/language-switch";
import { BrandLogo } from "./brand-logo";
import { navigation, services } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const mainPages = [{ href: "/", label: "Inicio" }, ...navigation];

  // Focus management for mobile nav
  useEffect(() => {
    if (open && mobileNav.current) {
      const firstFocusable = mobileNav.current.querySelector<HTMLElement>(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    } else if (!open) {
      toggle.current?.focus();
    }
  }, [open]);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="container header-inner">
        <BrandLogo priority />

        <nav className="nav-desktop" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              className="nav-link"
              href={item.href}
              aria-current={
                pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "")
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <BookingLink className="btn btn-signal btn-sm header-cta" />

        <LanguageSwitch locale="es" />

        <button
          ref={toggle}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="nav-mobile"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        ref={mobileNav}
        id="nav-mobile"
        className="nav-mobile"
        data-open={open ? "true" : "false"}
        aria-label="Navegación móvil"
        hidden={!open}
      >
        <div className="nav-mobile-section">
          <h3 className="nav-mobile-section-title">Páginas principales</h3>
          {mainPages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-mobile-link"
              aria-current={
                pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "")
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="nav-mobile-section">
          <h3 className="nav-mobile-section-title">Servicios</h3>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/${s.slug}/`}
              className="nav-mobile-link"
              onClick={() => setOpen(false)}
            >
              {s.name}
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="nav-mobile-section nav-mobile-actions">
          <BookingLink className="btn btn-signal" />
          <LanguageSwitch locale="es" />
        </div>
      </nav>
    </header>
  );
}