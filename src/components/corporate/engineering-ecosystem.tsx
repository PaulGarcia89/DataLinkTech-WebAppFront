"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import styles from "@/styles/corporate-about.module.css";

const disciplines = [
  { title: "Software", category: "APLICACIONES Y EXPERIENCIAS", description: "Diseño y desarrollo de herramientas digitales a medida para apoyar procesos y conectar personas.", application: "Aplicación empresarial: organizar información y tareas en una experiencia clara.", href: "/software-a-medida/", action: "Explorar desarrollo de software" },
  { title: "Inteligencia y automatización", category: "DATOS Y FLUJOS", description: "Inteligencia artificial y automatización aplicadas a tareas y flujos de información.", application: "Aplicación empresarial: conectar pasos repetitivos y apoyar la revisión de información.", href: "/ia-y-automatizacion/", action: "Explorar IA y automatización" },
  { title: "Redes e infraestructura", category: "CONECTIVIDAD Y SISTEMAS", description: "Redes e infraestructura tecnológica para conectar equipos, espacios y sistemas.", application: "Aplicación empresarial: construir una base para la comunicación entre dispositivos.", href: "/redes-e-infraestructura/", action: "Explorar redes e infraestructura" },
  { title: "Seguridad electrónica", category: "PROTECCIÓN Y CONTROL", description: "Soluciones de seguridad electrónica y control adaptadas al entorno de cada negocio.", application: "Aplicación empresarial: mejorar la visibilidad y el control de espacios.", href: "/seguridad-y-control/", action: "Explorar seguridad y control" },
  { title: "Soporte tecnológico", category: "CONTINUIDAD Y ACOMPAÑAMIENTO", description: "Soporte para atender necesidades técnicas y acompañar la operación de los sistemas.", application: "Aplicación empresarial: contar con un punto de contacto para necesidades tecnológicas.", href: "/soporte-it/", action: "Explorar soporte tecnológico" },
] as const;

export function EngineeringEcosystem() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const item = disciplines[active];
  return <section className={styles.ecosystem} aria-labelledby="ecosystem-title"><div className={styles.inner}>
    <div className={styles.sectionHead}><p className={styles.eyebrow}>02 / ECOSISTEMA TECNOLÓGICO</p><div><h2 id="ecosystem-title">Una visión conectada.<br />Distintas disciplinas.</h2><p>Selecciona un área para explorar cómo se relaciona con una necesidad empresarial.</p></div></div>
    <div className={styles.ecosystemGrid}><div className={styles.diagram} aria-hidden="true"><svg viewBox="0 0 500 380" fill="none"><path d="M250 190 L90 65 M250 190 L410 65 M250 190 L70 280 M250 190 L430 280 M250 190 L250 350"/><circle cx="250" cy="190" r="87"/><circle cx="250" cy="190" r="65"/><circle cx="90" cy="65" r="7"/><circle cx="410" cy="65" r="7"/><circle cx="70" cy="280" r="7"/><circle cx="430" cy="280" r="7"/><circle cx="250" cy="350" r="7"/><text x="250" y="184" textAnchor="middle">DATA</text><text x="250" y="213" textAnchor="middle">LINK</text></svg><span>ENGINEERING / CONNECTED SYSTEMS</span></div>
      <div className={styles.controls}><div className={styles.controlList} role="group" aria-label="Áreas de conocimiento">{disciplines.map((discipline, index)=><button key={discipline.title} type="button" aria-pressed={active===index} onClick={()=>setActive(index)}><span>0{index+1}</span>{discipline.title}<b aria-hidden="true">↗</b></button>)}</div><motion.div className={styles.detail} key={active} initial={reduced ? false : {opacity:0, y:8}} animate={{opacity:1,y:0}} transition={{duration:reduced ? 0 : .2}} aria-live="polite"><p>{item.category}</p><h3>{item.title}</h3><p>{item.description}</p><p>{item.application}</p><Link href={item.href}>{item.action} <span aria-hidden="true">↗</span></Link></motion.div></div>
    </div></div></section>;
}
