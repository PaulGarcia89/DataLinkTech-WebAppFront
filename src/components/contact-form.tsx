"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight } from "lucide-react";
import { trackContact } from "@/i18n/contact-events";
import { useToast } from "@/components/toast";
import { services } from "@/lib/content";

const contactSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio").max(100),
  email: z.string().email("Correo electrónico inválido").max(200),
  company: z.string().max(150).optional(),
  service: z.string().min(1, "Selecciona una opción"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres").max(5000),
  _gotcha: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const serviceOptions = [
  ...services.map((s) => ({ value: s.name, label: s.name })),
  { value: "Diseño web", label: "Diseño web" },
  { value: "Quiero orientación para mi proyecto", label: "Quiero orientación para mi proyecto" },
];

export function ContactForm() {
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "",
      message: "",
      _gotcha: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot check
    if (data._gotcha) {
      console.log("[ContactForm] Honeypot triggered");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        const errorMsg = result.message || "Error al enviar la consulta";
        showToast(errorMsg, "error");
        return;
      }

      showToast("Recibimos tu consulta. Nos pondremos en contacto contigo por correo.", "success");
      trackContact("contact_form_success");
      reset();
    } catch {
      showToast("No pudimos enviar la consulta. Inténtalo de nuevo o escríbenos por WhatsApp.", "error");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} aria-busy={isSubmitting} noValidate>
      <div hidden aria-hidden="true">
        <label>
          No completar
          <input {...register("_gotcha")} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <h2>Cuéntanos tu proyecto</h2>
      <p className="form-note">Los campos marcados con * son obligatorios.</p>

      <div className="form-row">
        <label>
          Nombre *
          <input
            {...register("name")}
            autoComplete="name"
            maxLength={100}
            placeholder="Tu nombre"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="form-error" role="alert">
              {errors.name.message}
            </p>
          )}
        </label>
        <label>
          Correo electrónico *
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            maxLength={200}
            placeholder="tu@empresa.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">
              {errors.email.message}
            </p>
          )}
        </label>
      </div>

      <label>
        Empresa
        <input
          {...register("company")}
          autoComplete="organization"
          maxLength={150}
          placeholder="Nombre de tu empresa"
        />
      </label>

      <label>
        ¿En qué podemos ayudarte? *
        <select {...register("service")} aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined}>
          <option value="" disabled>
            Selecciona una solución
          </option>
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="service-error" className="form-error" role="alert">
            {errors.service.message}
          </p>
        )}
      </label>

      <label>
        Cuéntanos tu idea *
        <textarea
          {...register("message")}
          rows={5}
          minLength={10}
          maxLength={5000}
          placeholder="¿Qué reto tienes hoy y qué te gustaría lograr?"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="form-error" role="alert">
            {errors.message.message}
          </p>
        )}
      </label>

      <p className="form-note">
        Usaremos tus datos para responder a esta consulta. El envío se procesa de forma segura. No incluyas contraseñas ni información sensible.
      </p>

      <button className="btn btn-signal" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Enviando…" : "Enviar consulta"}
        <ArrowUpRight size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
