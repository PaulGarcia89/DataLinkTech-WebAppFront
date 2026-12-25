import Link from "next/link";
import Image from "next/image";
import { InfrastructureHero } from "./infrastructure-hero";
import { EngagementOptions } from "@/components/engagement-options";
import { NeedsSection } from "./needs-section";

export function Hero() {
  return (
    <>
      <InfrastructureHero />
      <EngagementOptions />
      <NeedsSection />

      <section className="plane plane-paper" aria-labelledby="solutions-by-need">
        <div className="container" style={{ paddingBlock: "var(--s-8)" }}>
          <p className="eyebrow">ENCUENTRA TU SOLUCIÓN</p>
          <h2 id="solutions-by-need">¿Qué necesita resolver tu negocio?</h2>
          <div className="platform-preview-cards solutions-by-need-cards">
            <article className="platform-preview-card"><div><h3>Menos fallos en el local</h3><p>Redes, WiFi, cámaras y soporte para la operación diaria.</p><Link className="link-arrow" href="/industrias/restaurantes/">Soluciones para restaurantes</Link></div></article>
            <article className="platform-preview-card"><div><h3>Ahorrar tiempo en tareas repetitivas</h3><p>Automatización de consultas, reservas y procesos según tus necesidades.</p><Link className="link-arrow" href="/ia-y-automatizacion/">Conocer automatización</Link></div></article>
            <article className="platform-preview-card"><div><h3>Organizar procesos con software</h3><p>Explora la plataforma y solicita una demostración de su alcance.</p><Link className="link-arrow" href="/plataforma/">Explorar plataforma</Link></div></article>
            <article className="platform-preview-card"><div><h3>Conectar equipos y espacios de trabajo</h3><p>Soporte, redes y herramientas para comercios y oficinas.</p><Link className="link-arrow" href="/industrias/">Explorar soluciones por industria</Link></div></article>
          </div>
        </div>
      </section>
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
