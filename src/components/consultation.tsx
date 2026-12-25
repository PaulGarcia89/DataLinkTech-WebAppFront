import { CalendarDays, ArrowUpRight } from "lucide-react";
import { bookingUrl } from "@/i18n/integrations";
import { contact } from "@/lib/content";

export function Consultation() {
  const booking = bookingUrl();
  const message =
    "Hola, quiero coordinar una consulta con DataLink Tech Corp. Mi negocio necesita ayuda con: ";
  return (
    <section className="consultation-card" aria-labelledby="consultation-title">
      <CalendarDays size={24} aria-hidden="true" />
      <h2 id="consultation-title">Agenda una evaluación tecnológica gratuita</h2>
      <p>
        {booking
          ? "En 30 minutos conversaremos sobre las necesidades de tu negocio y los posibles próximos pasos."
          : "Cuéntanos qué necesitas y qué horarios te convienen. Confirmaremos contigo la fecha y la modalidad de la consulta."}
      </p>
      <p>Para prepararte, piensa en el servicio que necesitas y el principal problema que quieres resolver. No necesitas enviar información sensible.</p>
      <a
        className="btn btn-primary"
        href={
          booking ?? `${contact.whatsapp}?text=${encodeURIComponent(message)}`
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        {booking ? "Elegir fecha y hora" : "Coordinar consulta por WhatsApp"}
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
      <small>
        {booking
          ? "El calendario se abre en una nueva pestaña. La reserva se confirma al completar el proceso en Google Calendar."
          : "La consulta queda agendada cuando confirmemos el horario por WhatsApp."}
      </small>
    </section>
  );
}
