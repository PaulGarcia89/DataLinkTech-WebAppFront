import Link from "next/link";
import Image from "next/image";
import { BookingLink } from "../booking-link";
import { IndustryCarousel } from "./industry-carousel";
import {
  ArrowRight,
  ChartNoAxesCombined,
  Database,
  Network,
  Settings2,
} from "lucide-react";

const operationalSteps = [
  {
    index: "01",
    title: "Capturar",
    copy: "Integra datos de cámaras, equipos y sistemas de operación.",
    icon: Database,
  },
  {
    index: "02",
    title: "Conectar",
    copy: "Unifica información en una infraestructura segura y confiable.",
    icon: Network,
  },
  {
    index: "03",
    title: "Decidir",
    copy: "Convierte datos en información útil para la operación.",
    icon: ChartNoAxesCombined,
  },
  {
    index: "04",
    title: "Ejecutar",
    copy: "Activa mejoras con procesos y equipos alineados.",
    icon: Settings2,
  },
] as const;

// Blur placeholders (20x20 blurred base64)
const BLUR_PRODUCTION = "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoUABQAPm0okUWyIiGb+qwBIAbEtIAAJ1OhKDXyx9wAAP7N6n0uJbrxJ5mCLPBIakwQrnE21nUgH5qOPYJF8unWRwS3tIAA";
const BLUR_WAREHOUSE = "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAwCdASoUABQAPm0ylUgkIqIhKAgAgA2JZwC7ABfqe0AA/tJ9m+9nAi8N4MtUqCToO97Z5CfgNuEwAAA";
const BLUR_RESTAURANT = "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAQAwCdASoUABQAPm0wkkckIqGhKAqogA2JZwDDNBXmYJQA/uNA/+KbfrZr/daL8GyQcnOVorKX316JUwQrnEx4pd2u9BHKJHJmNvWXBtN6zYZAAAA=";
const BLUR_CAFE = "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAACwAwCdASoUABQAPm0wk0ckIqGhKAqogA2JZQCsABdzrX2Lf73zIAD+74RqJ4T93pXKVGLDd308xANY4wu+lwTOwQ/3rUSaoROu1vBEYZ1lqZMRxZ9LJJwAAAA=";

export function Hero() {
  return (
    <>
      <section className="operations-hero" aria-labelledby="home-heading">
        <div className="container operations-hero-grid">
          <div className="operations-hero-copy">
            <p className="operations-kicker">TECNOLOGÍA QUE CONECTA OPERACIONES</p>
            <h1 id="home-heading">
              De datos dispersos a <em>operaciones conectadas.</em>
            </h1>
            <p className="operations-lead">
              Conectamos software, equipos, cámaras, redes y procesos para que
              tu negocio opere con más claridad, seguridad y capacidad de crecer.
            </p>
            <div className="operations-actions">
              <BookingLink className="btn btn-primary" />
              <Link className="btn btn-hero-secondary" href="/plataforma/">
                Explorar la plataforma <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="operations-hero-art" aria-label="Flujo de una operación conectada">
            <div className="operations-art-image operations-art-image-main">
              <Image
                src="/images/productivity-production.webp"
                alt="Línea de producción conectada"
                fill
                priority
                sizes="(max-width: 1100px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL={BLUR_PRODUCTION}
                className="operations-hero-img"
              />
            </div>
            <div className="operations-art-image operations-art-image-secondary">
              <Image
                src="/images/warehouse.webp"
                alt="Operación de warehouse"
                fill
                priority
                sizes="(max-width: 1100px) 50vw, 38%"
                placeholder="blur"
                blurDataURL={BLUR_WAREHOUSE}
                className="operations-hero-img"
              />
            </div>
            <div className="operations-art-glow" aria-hidden="true" />
            <ol className="operations-flow" aria-label="Cómo conectamos tu operación">
              {operationalSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.title}>
                    <span className="operations-flow-index">{step.index}</span>
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <h2>{step.title}</h2>
                      <p>{step.copy}</p>
                    </div>
                    {index < operationalSteps.length - 1 ? (
                      <ArrowRight className="operations-flow-arrow" size={18} aria-hidden="true" />
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="platform-preview" aria-labelledby="platform-preview-heading">
        <div className="container">
          <div className="platform-preview-intro">
            <p className="eyebrow">NUESTRA PLATAFORMA</p>
            <h2 id="platform-preview-heading">Una base tecnológica<br />para operaciones reales.</h2>
            <p>Integramos datos, software, infraestructura e inteligencia para que todas las partes de tu operación trabajen de forma coordinada.</p>
            <Link className="link-arrow" href="/plataforma/">Conocer la plataforma <ArrowRight size={17} /></Link>
          </div>
          <div className="platform-preview-cards">
            {[
              ["/images/restaurant.webp", "Datos y analítica", "Cámaras, sensores y sistemas de operación en una misma vista.", BLUR_RESTAURANT],
              ["/images/warehouse.webp", "Infraestructura confiable", "Redes, seguridad y entornos escalables para operar sin interrupciones.", BLUR_WAREHOUSE],
              ["/images/productivity-cafe.webp", "Productividad con IA", "Visibilidad operativa para tomar decisiones y ejecutar mejoras.", BLUR_CAFE],
            ].map(([image, title, copy, blur], index) => (
              <article key={title} className="platform-preview-card">
                <span className="platform-card-index">0{index + 1}</span>
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={blur}
                  className="platform-preview-img"
                />
                <div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container home-industries" aria-label="Escenarios por industria">
        <IndustryCarousel />
      </section>
    </>
  );
}
