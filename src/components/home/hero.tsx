import Link from "next/link";
import Image from "next/image";
import { InfrastructureHero } from "./infrastructure-hero";
import { NeedsSection } from "./needs-section";

export function Hero() {
  return (
    <>
      <InfrastructureHero />
      <NeedsSection />

      <section className="platform-preview" aria-labelledby="platform-preview-heading">
        <div className="container">
          <div className="platform-preview-intro">
            <p className="eyebrow">SOFTWARE EMPRESARIAL</p>
            <h2 id="platform-preview-heading">Organiza empleados, inventarios y procesos.</h2>
            <p>Conoce nuestra propuesta de software empresarial. La demostración es ilustrativa; revisamos contigo la disponibilidad, el alcance y las condiciones de contratación de cada módulo.
            </p>
            <Link className="link-arrow" href="/plataforma/">Ver demostración del software</Link>
          </div>
          <div className="platform-preview-cards">
            <article className="platform-preview-card">
              <Image src="/images/restaurant.webp" alt="" width={800} height={450} />
              <div><h3>Personal</h3><p>Organiza información y documentos de tus empleados.
              </p></div>
            </article>
            <article className="platform-preview-card">
              <Image src="/images/warehouse.webp" alt="" width={800} height={450} />
              <div><h3>Inventarios</h3><p>Consulta opciones para controlar ingredientes y equipos.
              </p></div>
            </article>
            <article className="platform-preview-card">
              <Image src="/images/productivity-cafe.webp" alt="" width={800} height={450} />
              <div><h3>Productividad</h3><p>Explora cómo las cámaras pueden ayudar a revisar procesos.
              </p></div>
            </article>
          </div>
        </div>
      </section>

    </>
  );
}
