"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackContact, type ContactEvent } from "@/i18n/contact-events";
import { monitor } from "@/i18n/posthog-tracking";
import { bookingUrl } from "@/i18n/integrations";
export function ContactEvents() {
  const pathname = usePathname();
  useEffect(() => {
    const target = document.querySelector(".pricing-grid");
    if (!target) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !seen) { seen = true; void monitor("pricing_viewed"); observer.disconnect(); }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      const element =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (!(element instanceof HTMLAnchorElement)) return;
      const url = new URL(element.href);
      let name: ContactEvent | undefined;
      if (url.protocol === "tel:") name = "contact_phone_click";
      else if (url.protocol === "sms:") name = "contact_sms_click";
      else if (url.protocol === "mailto:") name = "contact_email_click";
      else if (url.hostname === "wa.me") name = "contact_whatsapp_click";
      else if (element.href === bookingUrl()) name = "booking_open";
      if (name) trackContact(name);
      if (url.hostname === "wa.me") void monitor("whatsapp_clicked");
      const text = (element.textContent || "").toLowerCase();
      if (/evaluación tecnológica gratuita|free technology assessment/.test(text)) void monitor("evaluation_clicked");
      if (/solicitar demostración|request a demo/.test(text)) void monitor("demo_requested");
    };
    const contact = (event: Event) => {
      const detail = (event as CustomEvent<{ event: string }>).detail;
      if (detail?.event === "contact_form_started" || detail?.event === "contact_form_success") void monitor(detail.event);
    };
    document.addEventListener("click", listener);
    window.addEventListener("datalink:contact", contact);
    return () => { document.removeEventListener("click", listener); window.removeEventListener("datalink:contact", contact); };
  }, []);
  return null;
}
