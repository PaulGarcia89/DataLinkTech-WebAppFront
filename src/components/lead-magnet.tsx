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
    // En producción: generar PDF o servir archivo estático
    const link = document.createElement("a");
    link.href = "/assets/checklist-automatizacion.pdf"; // Placeholder
    link.download = "Checklist-10-senales-automatizacion.pdf";
    link.click();
  };

  if (downloaded) {
    return (
      <section className="lead-magnet plane plane-navy" aria-labelledby="lead-magnet-title">
        <div className="container">
          <div className="lead-magnet__success">
            <CheckCircle className="lead-magnet__success-icon" size={48} aria-hidden="true" />
            <h2 id="lead-magnet-title">¡Listo! Tu checklist está en camino.</h2>
            <p>Hemos enviado el <strong>Checklist: 10 señales de que tu negocio necesita automatización</strong> a tu correo electrónico.</p>
            <button
              type="button"
              onClick={triggerDownload}
              className="btn btn-primary lead-magnet__download-btn"
            >
              <Download size={18} aria-hidden="true" />
              Descargar también aquí
            </button>
            <p className="lead-magnet__note">
              ¿Quieres que revisemos tu checklist juntos?
              <Link href="/contacto/" className="link-inline">
                Agenda una consulta sin compromiso
              </Link>
            </p>
          </div>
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
                  <CheckCircle size={16} aria-hidden="true" />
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
                <Mail size={18} aria-hidden="true" />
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
                  <Download size={18} aria-hidden="true" />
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
                  <X size={16} aria-hidden="true" />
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
      </div>
    </section>
  );
}