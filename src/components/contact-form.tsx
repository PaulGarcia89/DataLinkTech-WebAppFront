"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { trackContact } from "@/i18n/contact-events";
import { formEndpoint, hubspotOnly } from "@/i18n/integrations";
import { consentKey } from "@/i18n/analytics";
import { isValidPhoneNumber } from "libphonenumber-js/max";
import { contact } from "@/lib/content";
import { enabledPlatformModules } from "@/lib/platform-enabled";

const options = [
  { value: "general", label: "Contacto general" },
  { value: "orientacion", label: "Orientación tecnológica" },
  { value: "demo-saas", label: "Demostración del software empresarial" },
  { value: "software-a-medida", label: "Software a medida" },
  { value: "ia-y-automatizacion", label: "IA y automatización" },
  { value: "redes-e-infraestructura", label: "Internet, WiFi y redes" },
  { value: "seguridad-y-control", label: "Cámaras y seguridad electrónica" },
  { value: "soporte-it", label: "Soporte IT" },
  { value: "diseno-web", label: "Diseño web" },
  { value: "marketing-digital", label: "Marketing digital" },
  { value: "medicion-de-productividad", label: "Productividad con IA" },
] as const;
const schema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  contact: z.string().trim().min(1, "Indica un teléfono o correo electrónico").max(200).refine(value => z.string().email().safeParse(value).success || isValidPhoneNumber(value, "US"), "Introduce un correo o teléfono válido"),
  company: z.string().trim().max(150),
  service: z.string().refine(value => options.some(option => option.value === value), "Selecciona una opción"),
  message: z.string().trim().max(2000),
  privacyAccepted: z.boolean().refine(value => !hubspotOnly || value, "Acepta el aviso de privacidad para enviar la consulta"),
  _gotcha: z.string().max(200).optional(),
});
type Fields = z.infer<typeof schema>;
const subscribeLocation = (callback: () => void) => { window.addEventListener("popstate", callback); return () => window.removeEventListener("popstate", callback); };
const currentQuery = () => window.location.search;
const emptyQuery = () => "";

export function ContactForm() {
  const query = useSyncExternalStore(subscribeLocation, currentQuery, emptyQuery);
  const params = new URLSearchParams(query);
  const indexes = (params.get("modules") || "").split(",").filter(value => /^\d{1,2}$/.test(value)).map(Number);
  const modules = [...new Set(indexes)].filter(index => index >= 0 && index < enabledPlatformModules.length).map(index => enabledPlatformModules[index]);
  const sector = params.get("industry");
  const industry = sector === "restaurantes" ? "Restaurantes y cafeterías" : sector === "warehouse" ? "Almacenes y logística" : "";
  const endpoint = formEndpoint();
  const [status, setStatus] = useState<"idle" | "success" | "error" | "crm-error">("idle");
  const inFlight = useRef(false);
  const started = useRef(false);
  const providerAccepted = useRef(false);
  const requestId = useRef<string | null>(null);
  const pendingPayload = useRef<Record<string, unknown> | null>(null);
  const [locked, setLocked] = useState(false);
  const { register, handleSubmit, setValue, control, formState: { errors, isSubmitting } } = useForm<Fields>({ resolver: zodResolver(schema), defaultValues: { name: "", contact: "", company: "", service: "", message: "", privacyAccepted: false, _gotcha: "" } });
  const service = useWatch({ control, name: "service" });
  useEffect(() => {
    const params = new URLSearchParams(query);
    const requested = params.get("service");
    if (requested && options.some(option => option.value === requested)) {
      setValue("service", requested);
    }
  }, [query, setValue]);
  const serviceLabel = options.find(option => option.value === service)?.label || "Contacto general";
  const whatsappText = "Hola, quisiera información sobre " + serviceLabel + (service === "demo-saas" && modules.length ? ": " + modules.join(", ") : "") + (industry ? " · " + industry : "") + ".";
  const whatsapp = `${contact.whatsapp}?text=${encodeURIComponent(whatsappText)}`;
  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    trackContact("contact_form_started");
  };
  const onSubmit = async (data: Fields) => {
    if (inFlight.current || status === "success") return;
    if (data._gotcha) { setStatus("error"); return; }
    if (!endpoint) { setStatus("error"); return; }
    inFlight.current = true;
    setStatus("idle");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const email = z.string().email().safeParse(data.contact).success ? data.contact : "";
      if (!requestId.current) {
        try {
          const saved = sessionStorage.getItem("datalink:pending-request");
          requestId.current = saved && /^[0-9a-f-]{36}$/.test(saved) ? saved : window.crypto.randomUUID();
          sessionStorage.setItem("datalink:pending-request", requestId.current);
        } catch { requestId.current = window.crypto.randomUUID(); }
      }
      const request = requestId.current;
      const source = (new URLSearchParams(window.location.search).get("utm_source") || "").toLowerCase();
      const referrer = (() => { try { return new URL(document.referrer).hostname.toLowerCase(); } catch { return ""; } })();
      const candidate = source || referrer;
      const acquisitionChannel = candidate === "direct" ? "direct" : /(^|\.)(google)(\.|$)/.test(candidate) ? "google" : /(^|\.)(facebook|fb)(\.|$)/.test(candidate) ? "facebook" : /(^|\.)(instagram|ig)(\.|$)/.test(candidate) ? "instagram" : candidate ? "other" : "direct";
      const service = options.find(option => option.value === data.service)?.label || "";
      if (hubspotOnly) {
        let analyticsConsent = false;
        try { analyticsConsent = localStorage.getItem(consentKey) === "granted"; } catch { /* optional */ }
        pendingPayload.current ??= { submissionVersion: 1, requestId: request, name: data.name, email, phone: email ? "" : data.contact, company: data.company, service: data.service, message: data.message, industry, modules: data.service === "demo-saas" ? modules.join(", ") : "", sourcePage: window.location.pathname, acquisitionChannel: analyticsConsent ? acquisitionChannel : "unknown", analyticsConsent, privacyAccepted: data.privacyAccepted, language: window.location.pathname.startsWith("/en/") ? "en" : "es", honeypot: data._gotcha || "" };
        setLocked(true);
        const response = await fetch(endpoint, { method: "POST", signal: controller.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify(pendingPayload.current) });
        const result = await response.json().catch(() => null);
        if (response.status === 400 || response.status === 413) {
          // Validation failures happen before any CRM write; allow correction.
          pendingPayload.current = null;
          setLocked(false);
        }
        if (!response.ok || result?.ok !== true || result?.submissionVersion !== 1) throw new Error("lead_unconfirmed");
        trackContact("contact_form_success");
        try { sessionStorage.removeItem("datalink:pending-request"); } catch { /* optional */ }
        setStatus("success");
        return;
      }
      if (!providerAccepted.current) {
        const response = await fetch(endpoint, { method: "POST", signal: controller.signal, headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ name: data.name, email, phone: email ? "" : data.contact, company: data.company, service, industry, message: data.message, modules: data.service === "demo-saas" ? modules.join(", ") : "", source_page: window.location.pathname, acquisition_channel: acquisitionChannel, _gotcha: data._gotcha || "", _subject: "Nueva solicitud desde DataLink" }) });
        const result: unknown = await response.json().catch(() => null);
        if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) throw new Error("formspree_rejected");
        providerAccepted.current = true;
        trackContact("contact_form_success");
      }
      const crmResponse = await fetch("/api/hubspot-lead", { method: "POST", signal: controller.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requestId: request, name: data.name, email, phone: email ? "" : data.contact, company: data.company, service, message: data.message, sourcePage: window.location.pathname, acquisitionChannel, honeypot: data._gotcha || "" }) });
      const crmResult: unknown = await crmResponse.json().catch(() => null);
      if (!crmResponse.ok || !crmResult || typeof crmResult !== "object" || !("ok" in crmResult) || crmResult.ok !== true) throw new Error("crm_sync_failed");
      try { sessionStorage.removeItem("datalink:pending-request"); } catch { /* optional */ }
      setStatus("success");
    } catch { setStatus(providerAccepted.current ? "crm-error" : "error"); } finally { window.clearTimeout(timeout); inFlight.current = false; }
  };
  return <form className="form" onFocusCapture={markStarted} onSubmit={event => { void handleSubmit(onSubmit)(event); }} aria-busy={isSubmitting} noValidate>
    <div hidden aria-hidden="true"><label>No completar<input {...register("_gotcha")} tabIndex={-1} autoComplete="off" /></label></div>
    <h2>Cuéntanos qué necesitas</h2><p className="form-note">Los campos marcados con * son obligatorios.</p>
    <fieldset disabled={hubspotOnly && locked} style={{ border: 0, padding: 0, margin: 0, minWidth: 0, display: "grid", gap: "1rem" }}>
    <div className="form-row"><label>Nombre *<input {...register("name")} autoComplete="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}/>{errors.name && <p id="name-error" className="form-error" role="alert">{errors.name.message}</p>}</label>
    <label>Teléfono o correo electrónico *<input {...register("contact")} autoComplete="email" maxLength={200} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "contact-error" : undefined}/>{errors.contact && <p id="contact-error" className="form-error" role="alert">{errors.contact.message}</p>}</label></div>
    <label>Empresa (opcional)<input {...register("company")} autoComplete="organization" maxLength={150}/></label>
    <label>Servicio de interés *<select {...register("service")} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}><option value="" disabled>Selecciona una opción</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>{errors.service && <p id="service-error" className="form-error" role="alert">{errors.service.message}</p>}</label>
    {service === "demo-saas" && modules.length > 0 && <p className="form-note">Módulos seleccionados: {modules.join(", ")}</p>}
    {industry && <p className="form-note">Industria: {industry}</p>}
    <label>Descripción breve (opcional)<textarea {...register("message")} rows={4} maxLength={2000} placeholder="¿Qué necesitas resolver?"/></label>
    {hubspotOnly && <label className="form-consent"><span><input type="checkbox" {...register("privacyAccepted")} aria-invalid={!!errors.privacyAccepted} aria-describedby="lead-privacy"/> He leído el aviso de privacidad y solicito que respondan a mi consulta.</span>{errors.privacyAccepted && <p className="form-error" role="alert">{errors.privacyAccepted.message}</p>}</label>}
    </fieldset>
    <p id="lead-privacy" className="form-note">{hubspotOnly ? "DataLink guardará tu consulta en HubSpot para responder y dar seguimiento a tu solicitud. No te suscribimos a publicidad. Para consultar o solicitar la eliminación de tus datos, escribe al correo corporativo. No incluyas contraseñas ni información sensible." : "Usaremos estos datos para responder a tu consulta. Formspree procesa el envío. No incluyas contraseñas ni información sensible."} <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
    {!endpoint && <p role="status">El formulario web aún no está disponible. Puedes contactarnos por WhatsApp o reservar una consulta.</p>}
    {status === "success" ? <p className="form-status" role="status">{hubspotOnly ? "Recibimos tu solicitud. Nos pondremos en contacto contigo." : "Formspree recibió tu solicitud y quedó registrada en HubSpot. Nos pondremos en contacto contigo."}</p> : <><button className="btn btn-signal" type="submit" disabled={isSubmitting || !endpoint}>{isSubmitting ? "Enviando…" : status === "crm-error" ? "Reintentar sincronización" : status === "error" ? "Reintentar envío" : "Enviar solicitud"}<ArrowUpRight size={18} aria-hidden="true"/></button>{hubspotOnly && locked && status === "error" && <p className="form-note">Reintentaremos la misma solicitud para evitar duplicados. Tus datos se conservan mientras esta página permanezca abierta.</p>}{status === "error" && <p className="form-error" role="alert">No pudimos confirmar el envío. Tus datos siguen aquí. Antes de reintentar, ten en cuenta que la solicitud podría haberse recibido si se interrumpió la conexión.</p>}{status === "crm-error" && <p className="form-error" role="alert">Formspree recibió tu consulta, pero no pudimos confirmar la sincronización con HubSpot. Tus datos siguen aquí; reintenta para completar el registro.</p>}</>}
    <a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true"/> Consultar por WhatsApp</a>
  </form>;
}
