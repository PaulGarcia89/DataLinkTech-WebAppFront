import { IndustrySolutions } from "@/components/industry-solutions";
import { IndustryShowcase } from "@/components/industry/industry-showcase";
import { pageMetadata } from "@/lib/seo";
import { SectionHead } from "@/components/home/sections";
import { VenueMap } from "@/components/visuals/venue-map";
import { CTA } from "@/components/footer";
import { TestimonialsStrip } from "@/components/testimonials";
import { LeadMagnet } from "@/components/client/lead-magnet";

export const metadata = pageMetadata(
  "Tecnología para restaurantes y empresas en Miami",
  "Automatización, software, POS, redes y seguridad para restaurantes, comercios y oficinas de Florida.",
  "/industrias/",
);

export default function Industries() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">INDUSTRIAS / MIAMI + SOUTH FLORIDA</p>
          <h1 style={{ marginTop: "var(--s-5)" }}>
            Cada negocio tiene
            <br />
            su ritmo. <em>Lo conectamos.</em>
          </h1>
          <p className="lead">
            Las herramientas cambian según el sector. El punto de partida es
            siempre el mismo: entender cómo funciona tu operación un día normal.
          </p>

          <IndustrySolutions expanded />
          <p className="sector-scope-note">
            El alcance se define tras evaluar tu operación y la compatibilidad
            de tus equipos y sistemas.
          </p>
        </div>
      </section>

      <IndustryShowcase />
      <section className="plane plane-navy plane-grid">
        <span className="plane-index">PLANO / EL LOCAL CONECTADO</span>
        <div className="container">
          <SectionHead
            split
            eyebrow="TODO EN UN MISMO PLANO"
            title={
              <>
                Red, cobro, cámaras e IA
                <br />
                <em>no son proyectos aparte.</em>
              </>
            }
            lead="Este es el plano de un local conectado. Explora cada capa para ver cómo se apoyan entre sí, en el orden en que conviene construirlas."
          />
          <VenueMap />
        </div>
      </section>

      <TestimonialsStrip />
      <LeadMagnet />
      <CTA
        title={
          <>
            Cuéntanos cómo funciona
            <br />
            tu negocio <em>hoy.</em>
          </>
        }
        copy="Revisamos tu operación y te decimos con claridad qué conviene resolver primero y qué puede esperar."
      />
    </>
  );
}
