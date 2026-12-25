"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Building2, Code2, Headset, Network, PanelsTopLeft, Pause, Play, ShieldCheck } from "lucide-react";
import styles from "@/styles/infrastructure-hero.module.css";

export function InfrastructureHero() {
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
  return (
    <section className={styles.hero} aria-labelledby="home-heading">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.kicker}>TECNOLOGÍA PARA TU EMPRESA</p>
          <h1 id="home-heading">Resolvemos los problemas tecnológicos <em>de tu empresa.</em></h1>
          <p className={styles.lead}>Software, inteligencia artificial, redes, cámaras de seguridad y soporte IT con un solo proveedor.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contacto/">Solicitar evaluación tecnológica gratuita <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className={styles.secondary} href="/soluciones/">Explorar servicios <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className={styles.demoLink} href="/plataforma/">Ver demostración del software <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div ref={graphicRef} className={styles.architecture} data-playing={visible && !paused}>
          <div className={styles.caption}><span>EMPRESA CONECTADA</span><button type="button" className={styles.motionToggle} onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? <Play size={14} aria-hidden="true"/> : <Pause size={14} aria-hidden="true"/>}{paused ? "Activar movimiento" : "Pausar movimiento"}</button></div>
          <div className={styles.orbit} aria-label="Ecosistema conceptual que conecta una empresa con software, inteligencia artificial, redes, seguridad, soporte y la plataforma SaaS">
            <svg className={styles.orbitLines} viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="300" cy="200" rx="230" ry="132"/><path d="M300 200 L300 68 M300 200 L500 134 M300 200 L500 266 M300 200 L300 332 M300 200 L100 266 M300 200 L100 134"/><path className={styles.signal} d="M300 200 L300 68 M300 200 L500 134 M300 200 L500 266 M300 200 L300 332 M300 200 L100 266 M300 200 L100 134"/></svg>
            <div className={styles.orbitHub} aria-hidden="true"><div className={styles.hubTop}><Building2/><strong>TU EMPRESA</strong><small>PERSONAS · OPERACIÓN</small></div><div className={styles.hubFace}/></div>
            <div className={`${styles.orbitNode} ${styles.orbitOne} ${styles.orbitActive}`}><Code2 aria-hidden="true"/><span>Software</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitTwo}`}><BrainCircuit aria-hidden="true"/><span>IA y automatización</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitThree}`}><Network aria-hidden="true"/><span>Redes e infraestructura</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitFour}`}><ShieldCheck aria-hidden="true"/><span>Seguridad</span></div>
            <div className={`${styles.orbitNode} ${styles.orbitFive}`}><Headset aria-hidden="true"/><span>Soporte IT</span></div>
            <Link className={`${styles.orbitNode} ${styles.orbitSix}`} href="/plataforma/"><PanelsTopLeft aria-hidden="true"/><span>Plataforma SaaS</span></Link>
          </div>
          <div className={styles.caption}><span>SERVICIOS + SOFTWARE EMPRESARIAL</span><span>DIAGRAMA CONCEPTUAL</span></div>
        </div>
      </div>
    </section>
  );
}
