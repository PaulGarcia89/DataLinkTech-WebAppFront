import { CommercialDemo } from "@/components/commercial-demo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, AlertCircle, DollarSign } from "lucide-react";
import { method, services, siteUrl } from "@/lib/content";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { Glyph } from "@/components/icons";
import { Reveal, RevealGroup } from "@/components/reveal";
import { SectionHead } from "@/components/home/sections";
import { StructuredData } from "@/components/structured-data";
import { VenueMap } from "@/components/visuals/venue-map";
import { ServiceFAQ } from "@/components/service-faq";
import { CTA } from "@/components/footer";

import { ServiceScope } from "@/components/service-scope";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata(
    `${service.name} en Miami`,
    `${service.description} Para negocios en Florida.`,
    `/${slug}/`,
  );
}

/** Capa del plano que conviene destacar en cada servicio físico. */
const VENUE_LAYER: Record<string, number> = {
  "redes-e-infraestructura": 0,
  "software-a-medida": 1,
  "seguridad-y-control": 2,
  "ia-y-automatizacion": 3,
  "soporte-it": 4,
};

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const layer = VENUE_LAYER[slug];

  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Soluciones", path: "/soluciones/" },
          { name: service.name, path: `/${slug}/` },
        ])}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: new URL(`/${slug}/`, siteUrl).href,
          areaServed: ["Florida"],
          provider: { "@id": `${siteUrl}/#organization` },
        }}
      />

      {/* --- Portada del servicio --- */}
      <Reveal variant="fade-up">
        <section className="page-hero">
          <div className="container">
            <Reveal variant="fade-left" delay={100}>
              <nav className="breadcrumb" aria-label="Ruta de navegación">
                <Link href="/soluciones/">Soluciones</Link>
                <span aria-hidden="true">/</span>
                <b>{service.name}</b>
              </nav>
            </Reveal>

            <div className="page-hero-grid">
              <Reveal variant="fade-left" delay={100}>
                <div>
                  <p className="eyebrow">
                    {service.index} · {service.tag}
                  </p>
                  <h1 style={{ marginTop: "var(--s-5)" }}>{service.name}</h1>
                  <p className="lead">{service.description}</p>
                  <Reveal variant="scale-up" delay={200}>
                    <div className="btn-row" style={{ marginTop: "var(--s-6)" }}>
                      <Link className="btn btn-primary" href="/contacto/">
                        Conversemos sobre tu negocio
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </Reveal>

              <Reveal variant="fade-right" delay={200}>
                <div className="svc-hero-panel">
                  <span className="mono">EL PUNTO DE PARTIDA</span>
                  <h2>{service.promise}</h2>
                  <RevealGroup variant="fade-up" staggerDelay={80} as="ul">
                    {service.capabilities.map((c) => (
                      <Reveal key={c.title} variant="fade-up">
                        <li>
                          <Check size={16} />
                          {c.title}
                        </li>
                      </Reveal>
                    ))}
                  </RevealGroup>
                  <Reveal variant="scale-up" delay={200}>
                    <span className="service-card__glyph">
                      <Glyph name={service.icon} size={23} />
                    </span>
                  </Reveal>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </Reveal>

      {/* --- Qué incluye --- */}
      <Reveal variant="fade-up">
        <section className="plane plane-paper plane-grid">
          <span className="plane-index">ALCANCE</span>
          <div className="container">
            <Reveal variant="fade-left" delay={100}>
              <SectionHead
                split
                eyebrow="QUÉ INCLUYE"
                title={
                  <>
                    Tres frentes de trabajo
                    <br />
                    <em>en un mismo servicio.</em>
                  </>
                }
                lead="Cada proyecto se ajusta al tamaño y al momento del negocio. Estos son los frentes que solemos cubrir."
              />
            </Reveal>
            <RevealGroup variant="fade-up" staggerDelay={100} as="div" className="capabilities">
              {service.capabilities.map((c) => (
                <Reveal key={c.title} variant="fade-up">
                  <div className="cap">
                    <h3>{c.title}</h3>
                    <p>{c.copy}</p>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      </Reveal>

      <ServiceScope slug={slug} />
      {slug === "ia-y-automatizacion" && <CommercialDemo />}

      {/* --- Qué cambia --- */}
      <Reveal variant="fade-up">
        <section className="plane plane-deep plane-grid">
          <span className="plane-index">RESULTADO</span>
          <div className="container-narrow">
            <Reveal variant="fade-left" delay={100}>
              <SectionHead
                eyebrow="QUÉ CAMBIA EN TU OPERACIÓN"
                title={
                  <>
                    Del día a día actual
                    <br />
                    <em>al que quieres tener.</em>
                  </>
                }
              />
            </Reveal>
            <RevealGroup variant="fade-up" staggerDelay={80} as="div" className="shifts">
              {service.shifts.map(([before, after]) => (
                <Reveal key={before} variant="fade-up">
                  <div className="shift-row">
                    <span>{before}</span>
                    <span className="shift-arrow" aria-hidden="true">
                      <ArrowRight size={19} />
                    </span>
                    <span>{after}</span>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      </Reveal>

      {/* --- Dónde vive este servicio --- */}
      {layer !== undefined && (
        <Reveal variant="fade-up">
          <section className="plane plane-navy plane-grid">
            <span className="plane-index">EN EL LOCAL</span>
            <div className="container">
              <Reveal variant="fade-left" delay={100}>
                <SectionHead
                  split
                  eyebrow="DÓNDE VIVE ESTE SERVICIO"
                  title={
                    <>
                      Tu negocio, visto
                      <br />
                      <em>como un solo sistema.</em>
                    </>
                  }
                  lead="Cada capa se planifica junto a las demás. Explora el plano para ver cómo encaja este servicio con el resto de la operación."
                />
              </Reveal>
              <Reveal variant="fade-right" delay={200}>
                <VenueMap initialLayer={layer} />
              </Reveal>
            </div>
          </section>
        </Reveal>
      )}

      {/* --- Inversión típica --- */}
      {service.pricing && (
        <Reveal variant="fade-up">
          <section className="plane plane-paper plane-grid">
            <span className="plane-index">INVERSIÓN TÍPICA</span>
            <div className="container">
              <Reveal variant="fade-left" delay={100}>
                <SectionHead
                  eyebrow="INVERSIÓN TÍPICA"
                  title={
                    <>
                      Costos claros.
                      <br />
                      <em>Sin sorpresas.</em>
                    </>
                  }
                  lead={service.pricing.note}
                />
              </Reveal>
              <RevealGroup variant="scale-up" staggerDelay={100} as="div" className="pricing-grid">
                <Reveal variant="scale-up">
                  <div className="pricing-card">
                    <DollarSign className="pricing-icon" size={28} aria-hidden="true" />
                    <h3>Setup inicial</h3>
                    <p className="pricing-value">{service.pricing.setup}</p>
                    <p className="pricing-label">Configuración y puesta en marcha</p>
                  </div>
                </Reveal>
                <Reveal variant="scale-up" delay={100}>
                  <div className="pricing-card">
                    <DollarSign className="pricing-icon" size={28} aria-hidden="true" />
                    <h3>Mensual</h3>
                    <p className="pricing-value">{service.pricing.monthly}</p>
                    <p className="pricing-label">Soporte, mantenimiento y evoluciones</p>
                  </div>
                </Reveal>
              </RevealGroup>
            </div>
          </section>
        </Reveal>
      )}

      {/* --- No es para ti si --- */}
      {service.notForYou && service.notForYou.length > 0 && (
        <Reveal variant="fade-up">
          <section className="plane plane-deep plane-grid">
            <span className="plane-index">NO ES PARA TI SI</span>
            <div className="container-narrow">
              <Reveal variant="fade-left" delay={100}>
                <SectionHead
                  eyebrow="NO ES PARA TI SI"
                  title={
                    <>
                      Honestidad ante todo.
                      <br />
                      <em>AHORRAMOS TIEMPO A AMBOS.</em>
                    </>
                  }
                />
              </Reveal>
              <RevealGroup variant="fade-up" staggerDelay={80} as="ul" className="not-for-you">
                {service.notForYou.map((item, i) => (
                  <Reveal key={i} variant="fade-up">
                    <li>
                      <AlertCircle size={20} aria-hidden="true" />
                      {item}
                    </li>
                  </Reveal>
                ))}
              </RevealGroup>
            </div>
          </section>
        </Reveal>
      )}

      {/* --- Testimonio --- */}
      {service.testimonial && (
        <Reveal variant="fade-up">
          <section className="plane plane-white plane-grid">
            <span className="plane-index">CASO REAL</span>
            <div className="container-narrow">
              <Reveal variant="fade-left" delay={100}>
                <SectionHead
                  eyebrow="CASO REAL"
                  title="Resultados que hablan por sí solos."
                />
              </Reveal>
              <Reveal variant="scale-up" delay={200} className="testimonial-card">
                <blockquote>
                  <p>&ldquo;{service.testimonial.quote}&rdquo;</p>
                  <footer>
                    <cite>{service.testimonial.author}</cite>
                    <span className="testimonial-metric">{service.testimonial.metric}</span>
                  </footer>
                </blockquote>
              </Reveal>
            </div>
          </section>
        </Reveal>
      )}

      {/* --- Cómo empezamos --- */}
      <Reveal variant="fade-up">
        <section className="plane plane-white plane-grid">
          <span className="plane-index">PROCESO</span>
          <div className="container">
            <Reveal variant="fade-left" delay={100}>
              <SectionHead
                eyebrow="CÓMO EMPEZAMOS"
                title={
                  <>
                    Cuatro pasos, <em>sin sorpresas.</em>
                  </>
                }
              />
            </Reveal>
          </div>
          <div className="container">
            <RevealGroup variant="fade-up" staggerDelay={100} as="div" className="method">
              {method.map((m) => (
                <Reveal key={m.step} variant="fade-up">
                  <div className="method-step">
                    <b>{m.step}</b>
                    <h3>{m.title}</h3>
                    <p>{m.copy}</p>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      </Reveal>

      {/* --- Otras soluciones --- */}
      <Reveal variant="fade-up">
        <section className="plane plane-tight plane-deep">
          <div className="container">
            <Reveal variant="fade-left" delay={100}>
              <p className="eyebrow" style={{ marginBottom: "var(--s-6)" }}>
                LAS SEIS SOLUCIONES
              </p>
            </Reveal>
            <RevealGroup variant="fade-up" staggerDelay={80} as="nav" className="svc-nav" aria-label="Otras soluciones">
              {services.map((s) => (
                <Reveal key={s.slug} variant="fade-up">
                  <Link
                    href={`/${s.slug}/`}
                    aria-current={s.slug === slug ? "page" : undefined}
                  >
                    <span className="mono">{s.index}</span>
                    <b>{s.name}</b>
                  </Link>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      </Reveal>

      <ServiceFAQ slug={slug} />
      <Reveal variant="fade-up">
        <CTA />
      </Reveal>
    </>
  );
}
