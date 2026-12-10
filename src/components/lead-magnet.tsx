"use client";

import { useState } from "react";
import { Download, Mail, CheckCircle, X } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/components/toast";

const leadMagnetSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Correo electrónico inválido"),
  company: z.string().optional(),
  _gotcha: z.string().optional(),
});

type LeadMagnetData = z.infer<typeof leadMagnetSchema>;

const CHECKLIST_ITEMS = [
  "¿Pierdes reservas o pedidos fuera de horario?",
  "¿Tu equipo copia datos entre herramientas a mano?",
  "¿El Wi-Fi falla en hora punta (salón, cocina, terraza)?",
  "¿Tienes cámaras que nadie revisa habitualmente?",
  "¿Usas 3+ proveedores IT para problemas distintos?",
  "¿No sabes cuánto tarda realmente cada proceso operativo?",
  "¿Faltan respaldos verificados de tu información crítica?",
  "¿El POS no está conectado a inventario ni informes?",
  "¿Respondes las mismas consultas una y otra vez?",
  "¿No tienes visibilidad de cuellos de botella en operación?",
];

export function LeadMagnet() {
  const { showToast } = useToast();
  const [downloaded, setDownloaded] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadMagnetData>({
    resolver: zodResolver(leadMagnetSchema),
    defaultValues: { name: "", email: "", company: "", _gotcha: "" },
  });

  const onSubmit = async (data: LeadMagnetData) => {
    if (data._gotcha) return;

    try {
      const response = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        showToast(result.message || "Error al procesar la solicitud", "error");
        return;
      }

      setDownloaded(true);
      showToast("¡Checklist descargado! Revisa tu correo.", "success");
    } catch {
      showToast("No pudimos procesar la solicitud. Inténtalo de nuevo.", "error");
    }
  };

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = "/assets/checklist-automatizacion.pdf";
    link.download = "Checklist-10-senales-automatizacion.pdf";
    link.click();
  };

  if (downloaded) {
    return (
      <section className="lead-magnet plane plane-navy" aria-labelledby="lead-magnet-title">
        <div className="container">
          <div className="lead-magnet__success">
            <svg className="lead-magnet__success-icon" size={48} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <h2 id="lead-magnet-title">¡Listo! Tu checklist está en camino.</h2>
            <p>Hemos enviado el <strong>Checklist: 10 señales de que tu negocio necesita automatización</strong> a tu correo electrónico.</p>
            <button
              type="button"
              onClick={triggerDownload}
              className="btn btn-primary lead-magnet__download-btn"
            >
              <svg className="lead-magnet__download-icon" size={18} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/></svg>
              Descargar también aquí
            </button>
            <p className="lead-magnet__note">
              ¿Quieres que revisemos tu checklist juntos?
              <Link href="/contacto/" className="link-inline">
                Agenda una consulta sin compromiso
              </Link>
            </p>
          </div>
        </section>
    );
  }

  return (
    <section className="lead-magnet plane plane-deep" aria-labelledby="lead-magnet-title">
      <div className="container">
        <div className="lead-magnet__grid">
          <div className="lead-magnet__content">
            <p className="eyebrow">LEAD MAGNET</p>
            <h2 id="lead-magnet-title">
              ¿Tu negocio está listo
              <br />
              para <em>automatizar</em>?
            </h2>
            <p className="lead-magnet__description">
              Descarga el checklist de 10 puntos para identificar qué procesos
              puedes automatizar hoy mismo y cuáles necesitan más preparación.
            </p>

            <ul className="lead-magnet__preview" aria-label="Vista previa del checklist">
              {CHECKLIST_ITEMS.slice(0, 5).map((item, i) => (
                <li key={i}>
                  <svg size={16} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  {item}
                </li>
              ))}
              <li className="lead-magnet__preview-more">
                <span>+ {CHECKLIST_ITEMS.length - 5} puntos más en el PDF completo</span>
              </li>
            </ul>

            {!showForm ? (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="btn btn-primary lead-magnet__trigger"
              >
                <svg size={18} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2zm0 4v12h16V4H4z"/></svg>
                Recibir checklist por email
              </button>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="lead-magnet__form" noValidate>
                <div hidden aria-hidden="true">
                  <label>
                    No completar
                    <input {...register("_gotcha")} tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="lead-magnet__form-row">
                  <label>
                    Nombre *
                    <input
                      {...register("name")}
                      autoComplete="name"
                      placeholder="Tu nombre"
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p className="form-error" role="alert">{errors.name.message}</p>
                    )}
                  </label>
                  <label>
                    Correo electrónico *
                    <input
                      {...register("email")}
                      type="email"
                      autoComplete="email"
                      placeholder="tu@empresa.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="form-error" role="alert">{errors.email.message}</p>
                    )}
                  </label>
                </div>

                <label>
                  Empresa (opcional)
                  <input
                    {...register("company")}
                    autoComplete="organization"
                    placeholder="Nombre de tu empresa"
                  />
                </label>

                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando…" : "Enviar y descargar"}
                  <svg size={18} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/></svg>
                </button>

                <p className="lead-magnet__privacy">
                  Usaremos tu email solo para enviar el checklist y, opcionalmente,
                  hacer seguimiento. Sin spam. Puedes darte de baja en cualquier momento.
                </p>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="lead-magnet__cancel"
                  aria-label="Cancelar y volver"
                >
                  <svg size={16} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  Volver
                </button>
              </form>
            )}
          </div>

          <aside className="lead-magnet__visual" aria-hidden="true">
            <div className="lead-magnet__mockup">
              <div className="lead-magnet__mockup-header">
                <span className="lead-magnet__mockup-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="lead-magnet__mockup-content">
                <h3>Checklist: 10 señales</h3>
                <p>Automatización para tu negocio</p>
                <ul>
                  {CHECKLIST_ITEMS.map((item, i) => (
                    <li key={i}>
                      <span className="lead-magnet__check" aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    );
  }
}