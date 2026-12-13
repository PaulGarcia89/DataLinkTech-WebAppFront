"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Building2, Code2, Headset, Network, PanelsTopLeft, Pause, Play, ShieldCheck } from "lucide-react";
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
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const graphicRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = graphicRef.current;
    if (!element) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: 0.1 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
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
        <div ref={graphicRef} className={styles.architecture} data-playing={visible && !paused}>
          <div className={styles.caption}><span>EMPRESA CONECTADA</span><button type="button" className={styles.motionToggle} onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <Play size={14} aria-hidden="true"/> : <Pause size={14} aria-hidden="true"/>}{paused ? "Activar movimiento" : "Pausar movimiento"}</button></div>
          <div className={styles.orbit} aria-label="Ecosistema conceptual que conecta una empresa con software, inteligencia artificial, redes, seguridad, soporte y la plataforma SaaS">
            <svg className={styles.orbitLines} viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="300" cy="200" rx="230" ry="132"/><path d="M300 200 L300 68 M300 200 L500 134 M300 200 L500 266 M300 200 L300 332 M300 200 L100 266 M300 200 L100 134"/><path className={styles.signal} d="M300 200 L300 68 M300 200 L500 134 M300 200 L500 266 M300 200 L300 332 M300 200 L100 266 M300 200 L100 134"/></svg>
            <div className={styles.orbitHub} aria-hidden="true"><div className={styles.hubTop}><Building2/><strong>TU EMPRESA</strong><small>PERSONAS · OPERACIÓN</small></div><div className={styles.hubFace}/></div>
            <div className={`${styles.orbitNode} ${styles.orbitOne} ${active === 0 ? styles.orbitActive : ""}`}><Code2 aria-hidden="true"/><span>Software</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitTwo} ${active === 1 || active === 2 ? styles.orbitActive : ""}`}><BrainCircuit aria-hidden="true"/><span>IA y automatización</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitThree} ${active === 3 || active === 4 ? styles.orbitActive : ""}`}><Network aria-hidden="true"/><span>Redes e infraestructura</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitFour} ${active === 5 ? styles.orbitActive : ""}`}><ShieldCheck aria-hidden="true"/><span>Seguridad</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitFive} ${active === 6 ? styles.orbitActive : ""}`}><Headset aria-hidden="true"/><span>Soporte IT</span></div>
            <Link className={`${styles.orbitNode} ${styles.orbitSix}`} href="/plataforma/"><PanelsTopLeft aria-hidden="true"/><span>Plataforma SaaS</span></Link>
          </div>
          <div className={styles.caption}><span>SERVICIOS + SOFTWARE EMPRESARIAL</span><span>DIAGRAMA CONCEPTUAL</span></div>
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
