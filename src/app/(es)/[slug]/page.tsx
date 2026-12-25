import { CommercialDemo } from "@/components/commercial-demo";
import { ServiceHero } from "@/components/service-landing/service-hero";
import { landingPages, type LandingKey } from "@/lib/service-landing";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { method, services, siteUrl } from "@/lib/content";
import { commercialServices } from "@/lib/commercial-services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { Reveal, RevealGroup } from "@/components/reveal";
import { SectionHead } from "@/components/home/sections";
import { StructuredData } from "@/components/structured-data";
import { VenueMap } from "@/components/visuals/venue-map";
import { ServiceFAQ } from "@/components/service-faq";
import { CTA } from "@/components/footer";

import { LocalServiceContext } from "@/components/local-service-context";
import { CustomQuote } from "@/components/custom-quote";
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

      {slug in landingPages && <ServiceHero slug={slug as LandingKey} />}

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
                TODOS LOS SERVICIOS
              </p>
            </Reveal>
            <RevealGroup variant="fade-up" staggerDelay={80} as="nav" className="svc-nav" aria-label="Otras soluciones">
              {commercialServices.map((s) => (
                <Reveal key={s.href} variant="fade-up">
                  <Link
                    href={s.href}
                    aria-current={s.href.endsWith(`/${slug}/`) ? "page" : undefined}
                  >
                    <b>{s.title}</b>
                  </Link>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      </Reveal>

      <LocalServiceContext slug={slug} />
      <ServiceFAQ slug={slug} />
      <CustomQuote service={slug} />
      <Reveal variant="fade-up">
        <CTA />
      </Reveal>
    </>
  );
}
