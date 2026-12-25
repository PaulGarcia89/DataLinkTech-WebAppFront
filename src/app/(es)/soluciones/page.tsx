import Link from "next/link";
import { EngagementOptions } from "@/components/engagement-options";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { commercialServices } from "@/lib/commercial-services";
import styles from "@/styles/commercial-services.module.css";

export const metadata = pageMetadata(
  "Servicios tecnológicos para empresas",
  "Software, automatización, Internet, cámaras, diseño web, soporte IT, marketing y productividad con IA para empresas.",
  "/soluciones/",
);

export default function Solutions() {
  return <>
    <section className={styles.hero}><div className={styles.wrap}>
      <p className={styles.eyebrow}>SERVICIOS TECNOLÓGICOS</p>
      <h1>Encuentra la ayuda que tu empresa necesita.</h1>
      <p>Elige un servicio para conocer cómo podemos ayudarte, o cuéntanos qué necesitas resolver.</p>
      <Link href="/contacto/" className={styles.cta}>Solicitar evaluación tecnológica gratuita <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div></section>
    <EngagementOptions />
    <section className={styles.section} aria-labelledby="services-title"><div className={styles.wrap}>
      <h2 id="services-title">Nuestros servicios</h2>
      <p>Desde soporte para tus equipos hasta software y seguridad para tu negocio.</p>
      <div className={styles.list}>{commercialServices.map(service => <article key={service.href} className={styles.item}>
        <div><h3><Link href={service.href}>{service.title}</Link></h3><p>{service.description}</p></div>
        <Link className={styles.link} href={service.href} aria-label={`${"Conocer servicio"}: ${service.title}`}>Conocer servicio <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </article>)}</div>
      <div className={styles.software}><div><h2>¿Buscas software empresarial?</h2><p>Explora la plataforma de gestión y solicita una demostración.</p></div><Link href="/plataforma/">Ver software empresarial <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </div></section>
  </>;
}
