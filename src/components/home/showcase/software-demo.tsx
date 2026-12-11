"use client";
import { useState } from "react";
import styles from "@/styles/services-showcase.module.css";
const views = [
  {name:"Web", title:"Aplicación web", detail:"Información y procesos en un mismo lugar."},
  {name:"Móvil", title:"Experiencia móvil", detail:"Acceso adaptado a pantallas pequeñas."},
  {name:"Panel", title:"Panel empresarial", detail:"Una vista organizada para el equipo."},
] as const;
export function SoftwareDemo() {
  const [active,setActive]=useState(0);
  return <div className={styles.softwareDemo}>
    <div className={styles.demoTop}><span>SOFTWARE / CONCEPTO</span><span>01 — 03</span></div>
    <div className={styles.deviceStage}><div className={`${styles.screen} ${active === 1 ? styles.phone : ""}`}><div className={styles.screenBar}><i/><i/><i/></div><div className={styles.screenBody}><div className={styles.screenSide}><i/><i/><i/></div><div className={styles.screenContent}><span>{views[active].title}</span><div className={styles.screenTitle}/><div className={styles.screenColumns}><i/><i/><i/></div><div className={styles.screenRow}/><div className={styles.screenRow}/></div></div></div></div>
    <div className={styles.demoControls} role="group" aria-label="Explorar interfaces conceptuales">{views.map((view,i)=><button key={view.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{view.name}</button>)}</div>
    <p className={styles.demoNote} aria-live="polite">{views[active].detail} <span>Ejemplo conceptual.</span></p>
  </div>;
}
