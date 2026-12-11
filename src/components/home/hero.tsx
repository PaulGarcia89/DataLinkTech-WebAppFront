import Link from "next/link";
import Image from "next/image";
import { InfrastructureHero } from "./infrastructure-hero";
import { IndustryCarousel } from "./industry-carousel";

export function Hero() {
  return (
    <>
      <InfrastructureHero />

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
