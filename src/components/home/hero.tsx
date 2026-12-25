import Link from "next/link";
import Image from "next/image";
import { InfrastructureHero } from "./infrastructure-hero";
import { EngagementOptions } from "@/components/engagement-options";
import { NeedsSection } from "./needs-section";
import { ArrowUpRight, LayoutDashboard, Network, Sparkles, Store } from "lucide-react";

export function Hero() {
  return (
    <>
      <InfrastructureHero />
      <EngagementOptions />
      <NeedsSection />

      <section className="plane plane-deep solutions-by-need" aria-labelledby="solutions-by-need">
        <div className="container solutions-by-need-inner">
          <div className="solutions-by-need-heading">
            <div>
              <p className="eyebrow">ENCUENTRA TU SOLUCIÓN</p>
              <h2 id="solutions-by-need">Tecnología que resuelve lo importante.</h2>
            </div>
            <p className="solutions-by-need-intro">Elige por dónde empezar. Conectamos equipos, procesos y herramientas según lo que necesita tu operación.</p>
          </div>
          <div className="solutions-by-need-cards">
            <article className="solution-path-card">
              <div className="solution-path-meta"><span>01 / OPERACIÓN LOCAL</span><span className="solution-path-icon"><Store size={23} strokeWidth={1.7} aria-hidden="true" /></span></div>
              <h3>Tu local, funcionando mejor</h3>
              <p>Redes, WiFi, cámaras y soporte para que la tecnología acompañe el trabajo diario.</p>
              <Link className="solution-path-link" href="/industrias/restaurantes/">Soluciones para restaurantes <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </article>
            <article className="solution-path-card">
              <div className="solution-path-meta"><span>02 / AUTOMATIZACIÓN</span><span className="solution-path-icon"><Sparkles size={23} strokeWidth={1.7} aria-hidden="true" /></span></div>
              <h3>Más tiempo para tu equipo</h3>
              <p>Automatiza consultas, reservas y tareas repetitivas de acuerdo con tus procesos.</p>
              <Link className="solution-path-link" href="/ia-y-automatizacion/">Conocer automatización <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </article>
            <article className="solution-path-card">
              <div className="solution-path-meta"><span>03 / SOFTWARE EMPRESARIAL</span><span className="solution-path-icon"><LayoutDashboard size={23} strokeWidth={1.7} aria-hidden="true" /></span></div>
              <h3>Procesos más claros</h3>
              <p>Explora herramientas para organizar la información y la operación de tu negocio.</p>
              <Link className="solution-path-link" href="/plataforma/">Explorar plataforma <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </article>
            <article className="solution-path-card">
              <div className="solution-path-meta"><span>04 / REDES Y EQUIPOS</span><span className="solution-path-icon"><Network size={23} strokeWidth={1.7} aria-hidden="true" /></span></div>
              <h3>Todo conectado, en cada espacio</h3>
              <p>Soporte, redes y soluciones pensadas para comercios, oficinas y sus equipos.</p>
              <Link className="solution-path-link" href="/industrias/">Explorar soluciones por industria <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </article>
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
