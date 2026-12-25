"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { LanguageSwitch } from "@/i18n/language-switch";
import { BrandLogo } from "./brand-logo";
import { contact } from "@/lib/content";
import { commercialServices } from "@/lib/commercial-services";

const pages = [
  { href: "/plataforma/", label: "Software empresarial" },
  { href: "/industrias/", label: "Industrias" },
  { href: "/nosotros/", label: "Nosotros" },
  { href: "/contacto/", label: "Contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => { setOpen(false); setServicesOpen(false); };
  return <header className="site-header" onKeyDown={event => { if (event.key === "Escape") { if (servicesOpen) servicesButton.current?.focus(); else if (open) menuButton.current?.focus(); setOpen(false); setServicesOpen(false); } }}>
    <div className="container header-inner">
      <BrandLogo priority />
      <nav className="nav-desktop" aria-label="Navegación principal">
        <div className="service-menu" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false); }}>
          <button ref={servicesButton} className="nav-link service-menu-toggle" type="button" aria-expanded={servicesOpen} aria-controls="desktop-services" onClick={() => setServicesOpen(!servicesOpen)}>Servicios tecnológicos <ChevronDown size={16} aria-hidden="true" /></button>
          <div id="desktop-services" className="service-menu-panel" hidden={!servicesOpen}>
            <Link href="/soluciones/" className="service-menu-all" onClick={close}>Ver todos los servicios</Link>
            {commercialServices.map(service => <Link key={service.href} href={service.href} onClick={close}>{service.title}</Link>)}
          </div>
        </div>
        {pages.map(page => <Link key={page.href} className="nav-link" href={page.href} aria-current={pathname.replace(/\/$/, "") === page.href.replace(/\/$/, "") ? "page" : undefined} onClick={close}>{page.label}</Link>)}
      </nav>
      <Link href="/contacto/" className="btn btn-signal btn-sm header-cta" onClick={close}>Solicitar evaluación tecnológica gratuita</Link>
      <LanguageSwitch locale="es" />
      <button ref={menuButton} className="menu-btn" type="button" aria-expanded={open} aria-controls="nav-mobile" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>{open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
    </div>
    <nav id="nav-mobile" className="nav-mobile" aria-label="Navegación móvil" data-open={open ? "true" : "false"} hidden={!open}>
      {pages.map(page => <Link className="nav-mobile-link" key={page.href} href={page.href} onClick={close}>{page.label}</Link>)}
      <div className="mobile-contact-actions"><a href={`tel:${contact.tel}`}><Phone size={18} aria-hidden="true" /> Llamar</a><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a></div>
      <details className="mobile-service-menu" open><summary>Servicios tecnológicos <ChevronDown size={18} aria-hidden="true" /></summary><Link href="/soluciones/" onClick={close}>Ver todos los servicios</Link>{commercialServices.map(service => <Link key={service.href} href={service.href} onClick={close}>{service.title}</Link>)}</details>
    </nav>
  </header>;
}
