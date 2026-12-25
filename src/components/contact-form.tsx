"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { trackContact } from "@/i18n/contact-events";
import { formEndpoint } from "@/i18n/integrations";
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
const requestTypes = [
  { value: "quote", label: "Cotización de servicios" },
  { value: "general", label: "Contacto general" },
  { value: "support", label: "Solicitud de soporte IT" },
  { value: "demo", label: "Solicitud de demostración SaaS" },
  { value: "guidance", label: "Orientación tecnológica" },
] as const;
const schema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  contact: z.string().trim().min(1, "Indica un teléfono o correo electrónico").max(200).refine(value => z.string().email().safeParse(value).success || /^[+()\d\s.\-]{7,25}$/.test(value), "Introduce un correo o teléfono válido"),
  company: z.string().trim().max(150),
  requestType: z.string().refine(value => requestTypes.some(option => option.value === value), "Selecciona una opción"),
  service: z.string().refine(value => options.some(option => option.value === value), "Selecciona una opción"),
  message: z.string().trim().max(2000),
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
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const inFlight = useRef(false);
  const { register, handleSubmit, setValue, control, formState: { errors, isSubmitting } } = useForm<Fields>({ resolver: zodResolver(schema), defaultValues: { name: "", contact: "", company: "", requestType: "general", service: "", message: "", _gotcha: "" } });
  const service = useWatch({ control, name: "service" });
  useEffect(() => {
    const params = new URLSearchParams(query);
    const requested = params.get("service");
    if (requested && options.some(option => option.value === requested)) {
      setValue("service", requested);
      setValue("requestType", requested === "demo-saas" ? "demo" : requested === "soporte-it" ? "support" : requested === "orientacion" ? "guidance" : "quote");
    }
  }, [query, setValue]);
  const serviceLabel = options.find(option => option.value === service)?.label || "Contacto general";
  const whatsappText = "Hola, quisiera información sobre " + serviceLabel + (service === "demo-saas" && modules.length ? ": " + modules.join(", ") : "") + (industry ? " · " + industry : "") + ".";
  const whatsapp = `${contact.whatsapp}?text=${encodeURIComponent(whatsappText)}`;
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
      const response = await fetch(endpoint, { method: "POST", signal: controller.signal, headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ name: data.name, email, phone: email ? "" : data.contact, company: data.company, request_type: requestTypes.find(option => option.value === data.requestType)?.label, service: options.find(option => option.value === data.service)?.label, industry, message: data.message, modules: data.service === "demo-saas" ? modules.join(", ") : "", _gotcha: data._gotcha || "", _subject: "Nueva solicitud desde DataLink" }) });
      const result: unknown = await response.json().catch(() => null);
      if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) throw new Error("submission failed");
      setStatus("success");
      trackContact("contact_form_success");
    } catch { setStatus("error"); } finally { window.clearTimeout(timeout); inFlight.current = false; }
  };
  return <form className="form" onSubmit={event => { void handleSubmit(onSubmit)(event); }} aria-busy={isSubmitting} noValidate>
    <div hidden aria-hidden="true"><label>No completar<input {...register("_gotcha")} tabIndex={-1} autoComplete="off" /></label></div>
    <h2>Cuéntanos qué necesitas</h2><p className="form-note">Los campos marcados con * son obligatorios.</p>
    <div className="form-row"><label>Nombre *<input {...register("name")} autoComplete="name" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}/>{errors.name && <p id="name-error" className="form-error" role="alert">{errors.name.message}</p>}</label>
    <label>Teléfono o correo electrónico *<input {...register("contact")} autoComplete="email" maxLength={200} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? "contact-error" : undefined}/>{errors.contact && <p id="contact-error" className="form-error" role="alert">{errors.contact.message}</p>}</label></div>
    <label>Empresa (opcional)<input {...register("company")} autoComplete="organization" maxLength={150}/></label>
    <label>Tipo de solicitud *<select {...register("requestType")}>{requestTypes.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
    <label>Servicio de interés *<select {...register("service")} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}><option value="" disabled>Selecciona una opción</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>{errors.service && <p id="service-error" className="form-error" role="alert">{errors.service.message}</p>}</label>
    {service === "demo-saas" && modules.length > 0 && <p className="form-note">Módulos seleccionados: {modules.join(", ")}</p>}
    {industry && <p className="form-note">Industria: {industry}</p>}
    <label>Descripción breve (opcional)<textarea {...register("message")} rows={4} maxLength={2000} placeholder="¿Qué necesitas resolver?"/></label>
    <p className="form-note">Formspree procesa esta solicitud para que podamos responderte. No incluyas contraseñas ni información sensible.</p>
    {!endpoint && <p role="status">El formulario web aún no está disponible. Puedes contactarnos por WhatsApp o reservar una consulta.</p>}
    {status === "success" ? <p className="form-status" role="status">Formspree recibió tu solicitud. Nos pondremos en contacto contigo.</p> : <><button className="btn btn-signal" type="submit" disabled={isSubmitting || !endpoint}>{isSubmitting ? "Enviando…" : status === "error" ? "Reintentar envío" : "Enviar solicitud"}<ArrowUpRight size={18} aria-hidden="true"/></button>{status === "error" && <p className="form-error" role="alert">No pudimos confirmar el envío. Tus datos siguen aquí. Antes de reintentar, ten en cuenta que la solicitud podría haberse recibido si se interrumpió la conexión.</p>}</>}
    <a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true"/> Consultar por WhatsApp</a>
  </form>;
}
