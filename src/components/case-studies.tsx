import Link from "next/link";
import { ArrowUpRight, Building, Warehouse, UtensilsCrossed } from "lucide-react";
import { Reveal } from "@/components/reveal";

interface CaseStudy {
  id: string;
  industry: string;
  industryIcon: "venue" | "warehouse" | "office";
  title: string;
  challenge: string;
  solution: string;
  results: string[];
  ctaText: string;
  ctaHref: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "restaurante-casaviva",
    industry: "Restaurantes y hospitalidad",
    industryIcon: "venue",
    title: "CasaViva — Automatización de reservas y pedidos",
    challenge:
      "Un restaurante de 80 cubiertos en Coral Gables perdía 15-20 reservas mensuales por no contestar el teléfono fuera de horario. El equipo dedicaba 2h/día a gestionar WhatsApp manualmente.",
    solution:
      "Implementamos asistente de IA en WhatsApp Business para reservas 24/7, integración con POS Toast para pedidos online, y red Wi-Fi separada para salón/cocina/invitados.",
    results: [
      "Reservas recuperadas: +18/mes",
      "Tiempo gestión WhatsApp: -85%",
      "Ticket medio online: +22%",
    ],
    ctaText: "Ver solución para restaurantes",
    ctaHref: "/industrias/restaurantes/",
  },
  {
    id: "almacen-logistika",
    industry: "Warehouse y logística",
    industryIcon: "warehouse",
    title: "Logistika Miami — Conteo y tiempos con visión artificial",
    challenge:
      "Centro de distribución de 12,000 m² en Doral con conteos manuales propensos a error y sin visibilidad de cuellos de botella en zona de packing.",
    solution:
      "Instalamos 12 cámaras IP con análisis de visión artificial para conteo de unidades, medición de tiempos de ciclo por estación, y alertas de acumulación en zonas críticas.",
    results: [
      "Precisión conteo: 99.2%",
      "Tiempo ciclo packing: -18%",
      "Detección cuellos botella: tiempo real",
    ],
    ctaText: "Ver solución para almacenes",
    ctaHref: "/industrias/warehouse/",
  },
  {
    id: "oficina-crece",
    industry: "Oficinas y empresas en crecimiento",
    industryIcon: "office",
    title: "Crece Consulting — Software interno y soporte IT unificado",
    challenge:
      "Consultora de 45 personas en Brickell usaba 4 herramientas separadas (CRM, facturación, proyectos, RRHH) sin integración. Soporte IT reactivo con 3 proveedores distintos.",
    solution:
      "Desarrollamos portal interno a medida integrando CRM, facturación y proyectos. Unificamos soporte IT, redes, seguridad y respaldos bajo un solo SLA.",
    results: [
      "Tareas administrativas: -12h/semana",
      "Tiempo respuesta IT: <4h (SLA)",
      "Errores facturación: 0 en 6 meses",
    ],
    ctaText: "Ver solución para oficinas",
    ctaHref: "/contacto/",
  },
];

function IndustryIcon({ icon }: { icon: CaseStudy["industryIcon"] }) {
  const icons = {
    venue: UtensilsCrossed,
    warehouse: Warehouse,
    office: Building,
  };
  const Icon = icons[icon];
  return (
    <span className="case-study__industry-icon" aria-hidden="true">
      <Icon size={20} strokeWidth={1.8} />
    </span>
  );
}

export function CaseStudies() {
  const caseStudyCards = caseStudies.map((c, idx) => (
    <Reveal key={c.id} variant="fade-up" delay={idx * 120}>
      <article className="case-study">
        <div className="case-study__header">
          <IndustryIcon icon={c.industryIcon} />
          <span className="case-study__industry">{c.industry}</span>
        </div>
        <h3 className="case-study__title">{c.title}</h3>

        <div className="case-study__challenge">
          <span className="case-study__label">Reto</span>
          <p>{c.challenge}</p>
        </div>

        <div className="case-study__solution">
          <span className="case-study__label">Solución</span>
          <p>{c.solution}</p>
        </div>

        <ul className="case-study__results" aria-label="Resultados obtenidos">
          {c.results.map((r, i) => (
            <li key={i}>
              <span className="case-study__result-bullet" aria-hidden="true" />
              {r}
            </li>
          ))}
        </ul>

        <Link href={c.ctaHref} className="case-study__cta">
          {c.ctaText}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </article>
    </Reveal>
  ));

  return (
    <Reveal variant="fade-up">
      <section className="case-studies plane plane-paper" aria-labelledby="case-studies-title">
        <div className="container">
          <Reveal variant="fade-left" delay={100}>
            <div className="case-studies__head">
              <p className="eyebrow">CASOS REALES</p>
              <h2 id="case-studies-title">
                Resultados que hablan
                <br />
                por sí solos.
              </h2>
              <p className="case-studies__lead">
                Tres negocios de Miami que conectaron su operación con DataLink.
                Cada caso empezó con un diagnóstico y terminó con métricas claras.
              </p>
            </div>
          </Reveal>

          <div className="reveal-group case-studies__grid">
            {caseStudyCards}
        </div>
      </div>
    </section>
  </Reveal>
  );
}