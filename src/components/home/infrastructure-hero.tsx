"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "@/styles/infrastructure-hero.module.css";

const capabilities = [
  { name: "Software", description: "Software a medida para conectar procesos y equipos.", href: "/software-a-medida/", layer: "top" },
  { name: "Inteligencia artificial", description: "IA aplicada para apoyar decisiones y tareas de tu negocio.", href: "/ia-y-automatizacion/", layer: "middle" },
  { name: "Automatización", description: "Conectamos tareas y herramientas para dar continuidad a tu operación.", href: "/ia-y-automatizacion/", layer: "middle" },
  { name: "Infraestructura IT", description: "Una base tecnológica preparada para conectar tu negocio.", href: "/redes-e-infraestructura/", layer: "bottom" },
  { name: "Redes y conectividad", description: "Redes que conectan personas, sistemas y espacios.", href: "/redes-e-infraestructura/", layer: "bottom" },
  { name: "Seguridad electrónica", description: "Cámaras y control de acceso integrados a tu operación.", href: "/seguridad-y-control/", layer: "bottom" },
  { name: "Soporte tecnológico", description: "Acompañamiento técnico para mantener tu tecnología en marcha.", href: "/soporte-it/", layer: "bottom" },
] as const;

export function InfrastructureHero() {
  const [active, setActive] = useState(0);
  const item = capabilities[active];
  return (
    <section className={styles.hero} aria-labelledby="home-heading">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.kicker}><span>DL / 03</span> TECNOLOGÍA PARA EMPRESAS</p>
          <h1 id="home-heading">Una infraestructura.<br /><em>Todo conectado.</em></h1>
          <p className={styles.lead}>Desarrollamos software, automatizamos procesos y conectamos la infraestructura que sostiene tu operación.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/soluciones/">Explorar servicios <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className={styles.secondary} href="/plataforma/">Conocer el software <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className={styles.legend} aria-label="Capas del ecosistema">
            <span>SOFTWARE</span><span>INTELIGENCIA</span><span>INFRAESTRUCTURA</span>
          </div>
        </div>
        <div className={styles.architecture}>
          <div className={styles.caption}><span>CAPAS CONECTADAS</span><span>DATA / LINK / SYSTEM</span></div>
          <div className={styles.stack} data-active={item.layer} aria-label="Diagrama conceptual de capas tecnológicas">
            <div className={`${styles.slab} ${styles.top}`}><span>01 / APLICACIONES</span><b>SOFTWARE</b><small>PROCESOS · PERSONAS</small></div>
            <div className={styles.connection} />
            <div className={`${styles.slab} ${styles.middle}`}><span>02 / INTELIGENCIA</span><b>IA + AUTOMATIZACIÓN</b><small>DATOS · FLUJOS</small></div>
            <div className={styles.connection} />
            <div className={`${styles.slab} ${styles.bottom}`}><span>03 / BASE</span><b>INFRAESTRUCTURA</b><small>REDES · SEGURIDAD · SOPORTE</small></div>
          </div>
          <div className={styles.caption}><span>DIAGRAMA CONCEPTUAL</span><span>↗ DATA LINK TECH CORP</span></div>
        </div>
        <div className={styles.explore}>
          <div><p className={styles.label}>EXPLORA UNA CAPACIDAD</p><div className={styles.controls} role="group" aria-label="Explorar capacidades tecnológicas">
            {capabilities.map((capability, index) => <button key={capability.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{capability.name}<ArrowUpRight size={14} aria-hidden="true" /></button>)}
          </div></div>
          <div className={styles.detail} aria-live="polite"><span>0{active + 1} / 07</span><div><strong>{item.name}</strong><p>{item.description}</p><Link href={item.href}>Ver servicio <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
        </div>
        <nav className={styles.paths} aria-label="Líneas de negocio"><span>DOS FORMAS DE TRABAJAR CONTIGO</span><Link href="/soluciones/"><b>01</b> Servicios tecnológicos <ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/plataforma/"><b>02</b> Plataforma SaaS <ArrowUpRight size={17} aria-hidden="true" /></Link></nav>
      </div>
    </section>
  );
}
