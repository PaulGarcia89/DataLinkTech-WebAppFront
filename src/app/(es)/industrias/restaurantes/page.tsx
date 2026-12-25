import { RestaurantDemo } from "@/components/industry/restaurant-demo";
import localStyles from "@/styles/local-service.module.css";
import { RestaurantPaths } from "@/components/industry/restaurant-paths";
import { RestaurantIntro } from "@/components/industry/restaurant-intro";
import { RestaurantMap } from "@/components/industry/restaurant-map";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { services, siteUrl } from "@/lib/content";
import { Glyph } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/home/sections";
import { StructuredData } from "@/components/structured-data";
import { VenueMap } from "@/components/visuals/venue-map";
import { CTA } from "@/components/footer";

export const metadata = pageMetadata(
  "Tecnología para restaurantes en Miami",
  "POS, redes y Wi-Fi, cámaras, reservas y asistentes de IA para restaurantes de Florida, con un solo aliado tecnológico.",
  "/industrias/restaurantes/",
);

const SHIFTS: [string, string][] = [
  [
    "Mensajes sin responder fuera de hora",
    "Atención automatizada de consultas y reservas",
  ],
  [
    "Wi-Fi que se cae en hora pico",
    "Red dimensionada para salón, cocina y cobro",
  ],
  [
    "POS aislado del resto del negocio",
    "Evaluación de compatibilidad con inventario e informes",
  ],
  ["Cámaras que nadie revisa", "Monitoreo con acceso remoto"],
  ["Un proveedor distinto por cada falla", "Un solo número al que llamar"],
];

const STACK = [
  "ia-y-automatizacion",
  "redes-e-infraestructura",
  "seguridad-y-control",
  "soporte-it",
];

export default function Restaurants() {
  const stack = STACK.map((slug) => services.find((s) => s.slug === slug)!);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Tecnología para restaurantes",
          description:
            "POS, redes y Wi-Fi, videovigilancia, reservas y asistentes de IA para restaurantes en Florida.",
          url: `${siteUrl}/industrias/restaurantes/`,
          areaServed: ["Florida"],
          provider: { "@id": `${siteUrl}/#organization` },
        }}
      />

      <RestaurantIntro />
      <section className="plane plane-white plane-tight" aria-labelledby="restaurant-support-title">
        <div className={`container-narrow ${localStyles.content}`}>
          <p className="eyebrow">ATENCIÓN PARA TU RESTAURANTE</p>
          <h2 id="restaurant-support-title">Soporte POS y tecnología para restaurantes</h2>
          <p>Si el punto de venta pierde conexión o el WiFi no llega a todas las áreas, revisamos equipos, red y necesidades del equipo antes de proponer cambios.</p>
          <p>También podemos explorar automatizaciones para consultas, pedidos y reservas. Las integraciones y el alcance se confirman en cada propuesta.</p>
          <Link className={localStyles.link} href="/soporte-it/">Conocer el soporte IT para empresas →</Link>
        </div>
      </section>
      <div id="restaurante-plano"><RestaurantMap /></div>

      <section className="plane plane-navy plane-grid">
        <span className="plane-index">PLANO / TU LOCAL</span>
        <div className="container">
          <SectionHead
            split
            eyebrow="EL LOCAL CONECTADO"
            title={
              <>
                Capa por capa,
                <br />
                <em>en el orden correcto.</em>
              </>
            }
            lead="Primero la base física, después el cobro, luego la seguridad y por último la automatización. Explora cada capa del plano."
          />
          <VenueMap posConditional />
        </div>
      </section>

      <section className="plane plane-deep plane-grid">
        <span className="plane-index">RESULTADO</span>
        <div className="container-narrow">
          <SectionHead
            eyebrow="QUÉ CAMBIA EN EL SERVICIO"
            title={
              <>
                Menos interrupciones.
                <br />
                <em>Más mesas atendidas.</em>
              </>
            }
          />
          <Reveal className="shifts">
            {SHIFTS.map(([before, after]) => (
              <div className="shift-row" key={before}>
                <span>{before}</span>
                <span className="shift-arrow" aria-hidden="true">
                  <ArrowRight size={19} />
                </span>
                <span>{after}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="plane plane-paper plane-grid">
        <span className="plane-index">SOLUCIONES APLICADAS</span>
        <div className="container">
          <SectionHead
            split
            eyebrow="LO QUE SOLEMOS IMPLEMENTAR"
            title={
              <>
                Las soluciones que más
                <br />
                <em>pesan en hostelería.</em>
              </>
            }
            lead="Se implementan por etapas, empezando por lo que hoy detiene el servicio."
          />
          <Reveal className="services">
            {stack.map((s) => (
              <Link key={s.slug} href={`/${s.slug}/`} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__index">{s.index}</span>
                  <span className="service-card__glyph">
                    <Glyph name={s.icon} size={23} />
                  </span>
                </div>
                <h3>{s.name}</h3>
                <p className="service-card__promise">{s.promise}</p>
                <p>{s.description}</p>
                <span className="service-card__cta">
                  Ver solución
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <RestaurantDemo />
      <RestaurantPaths />
      <CTA
        title={
          <>
            Tu local, funcionando
            <br />
            como <em>un solo sistema.</em>
          </>
        }
        copy="Visitamos el local, revisamos lo que ya tienes instalado y proponemos un plan por etapas que no detiene el servicio."
      />
    </>
  );
}
