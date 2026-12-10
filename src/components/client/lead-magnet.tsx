import Link from "next/link";
import { Check, Download } from "lucide-react";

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
  return (
    <section className="lead-magnet plane plane-deep" aria-labelledby="lead-magnet-title">
      <div className="container lead-magnet__grid">
        <div className="lead-magnet__content">
          <p className="eyebrow">RECURSO GRATUITO</p>
          <h2 id="lead-magnet-title">¿Tu negocio está listo para automatizar?</h2>
          <p className="lead-magnet__description">Descarga el checklist de 10 puntos para identificar qué procesos puedes automatizar hoy mismo y cuáles necesitan más preparación.</p>
          <ul className="lead-magnet__preview" aria-label="Vista previa del checklist">
            {CHECKLIST_ITEMS.slice(0, 5).map((item) => (
              <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
            ))}
          </ul>
          <a className="btn btn-primary lead-magnet__trigger" href="/assets/checklist-automatizacion.pdf" download>
            <Download size={18} aria-hidden="true" /> Descargar checklist (PDF)
          </a>
          <p className="lead-magnet__privacy">Descarga gratuita, sin registro ni envío de datos.</p>
          <Link href="/contacto/" className="link-inline">Agenda una consulta sin compromiso</Link>
        </div>
        <aside className="lead-magnet__visual" aria-hidden="true">
          <div className="lead-magnet__mockup">
            <div className="lead-magnet__mockup-header"><span className="lead-magnet__mockup-dots"><span /><span /><span /></span></div>
            <div className="lead-magnet__mockup-content">
              <h3>Checklist: 10 señales</h3>
              <p>Automatización para tu negocio</p>
              <ul>{CHECKLIST_ITEMS.map((item) => <li key={item}><span className="lead-magnet__check">✓</span>{item}</li>)}</ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
