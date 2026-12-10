import Link from "next/link";
import Image from "next/image";
import { BookingLink } from "../booking-link";
import { IndustryCarousel } from "./industry-carousel";

export function Hero() {
  return (
    <>
      <section className="operations-hero" aria-labelledby="home-heading">
        <div className="container operations-hero-grid">
          <div className="operations-hero-copy">
            <p className="operations-kicker">TECNOLOGIA QUE CONECTA OPERACIONES</p>
            <h1 id="home-heading">
              De datos dispersos a <em>operaciones conectadas.</em>
            </h1>
            <p className="operations-lead">
              Conectamos software, equipos, camaras, redes y procesos para que
              tu negocio opere con mas claridad, seguridad y capacidad de crecer.
            </p>
            <div className="operations-actions">
              <BookingLink className="btn btn-primary" />
              <Link className="btn btn-hero-secondary" href="/plataforma/">
                Explorar la plataforma
              </Link>
            </div>
          </div>

          <div className="operations-hero-art" aria-label="Flujo de una operacion conectada">
            <div className="operations-art-image operations-art-image-main">
              <Image
                src="/images/productivity-production.webp"
                alt="Linea de produccion conectada"
                fill
                priority
                sizes="(max-width: 1100px) 100vw, 50vw"
                placeholder="blur"
                blurDataURL="data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoUABQAPm0okUWyIiGb+qwBIAbEtIAAJ1OhKDXyx9wAAP7N6n0uJbrxJ5mCLPBIakwQrnE21nUgH5qOPYJF8unWRwS3tIAA"
                className="operations-hero-img"
              />
            </div>
            <div className="operations-art-image operations-art-image-secondary">
              <Image
                src="/images/warehouse.webp"
                alt="Operacion de warehouse"
                fill
                priority
                sizes="(max-width: 1100px) 50vw, 38%"
                placeholder="blur"
                blurDataURL="data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAAAQAwCdASoUABQAPm0ylUgkIqIhKAgAgA2JZwC7ABfqe0AA/tJ9m+9nAi8N4MtUqCToO97Z5CfgNuEwAAA"
                className="operations-hero-img"
              />
            </div>
            <div className="operations-art-glow" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="platform-preview" aria-labelledby="platform-preview-heading">
        <div className="container">
          <div className="platform-preview-intro">
            <p className="eyebrow">NUESTRA PLATAFORMA</p>
            <h2 id="platform-preview-heading">Una base tecnologica para operaciones reales.</h2>
            <p>Integramos datos, software, infraestructura e inteligencia para que todas las partes de tu operacion trabajen de forma coordinada.
            </p>
            <Link className="link-arrow" href="/plataforma/">Conocer la plataforma</Link>
          </div>
          <div className="platform-preview-cards">
            <article className="platform-preview-card">
              <span className="platform-card-index">01</span>
              <Image src="/images/restaurant.webp" alt="" width={800} height={450} />
              <div><h3>Datos y analitica</h3><p>Camaras, sensores y sistemas de operacion en una misma vista.
              </p></div>
            </article>
            <article className="platform-preview-card">
              <span className="platform-card-index">02</span>
              <Image src="/images/warehouse.webp" alt="" width={800} height={450} />
              <div><h3>Infraestructura confiable</h3><p>Redes, seguridad y entornos escalables para operar sin interrupciones.
              </p></div>
            </article>
            <article className="platform-preview-card">
              <span className="platform-card-index">03</span>
              <Image src="/images/productivity-cafe.webp" alt="" width={800} height={450} />
              <div><h3>Productividad con IA</h3><p>Visibilidad operativa para tomar decisiones y ejecutar mejoras.
              </p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="container home-industries" aria-label="Escenarios por industria">
        <IndustryCarousel />
      </section>
    </>
  );
}
