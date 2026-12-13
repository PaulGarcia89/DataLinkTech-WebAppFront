"use client";
import { useState } from "react";
import { Code2, Database, LayoutDashboard, Smartphone, Globe2 } from "lucide-react";
import styles from "@/styles/services-showcase.module.css";
import graphic from "@/styles/showcase-graphics.module.css";
const views = [
  {name:"Web", title:"Aplicación web", detail:"Información y procesos en un mismo lugar."},
  {name:"Móvil", title:"Experiencia móvil", detail:"Acceso adaptado a pantallas pequeñas."},
  {name:"Panel", title:"Panel empresarial", detail:"Una vista organizada para el equipo."},
] as const;
export function SoftwareDemo() {
  const [active,setActive]=useState(0);
  return <div className={styles.softwareDemo}>
    <div className={styles.demoTop}><span>SOFTWARE / CONCEPTO</span><span>01 — 03</span></div>
    <div className={graphic.softwareScene} aria-hidden="true"><div className={graphic.sceneGrid}/><div key={active} className={`${graphic.deviceGroup} ${active===1?graphic.mobileView:""} ${active===2?graphic.panelView:""}`}><div className={graphic.deviceBack}/><div className={graphic.deviceFrame}><div className={graphic.deviceBar}><i/><i/><i/><span>DATA / LINK</span></div><div className={graphic.deviceBody}><div className={graphic.deviceSide}><i/><i/><i/><i/></div><div className={graphic.deviceContent}><div className={graphic.deviceHeader}><span>{views[active].title}</span><i/></div><div className={graphic.headingLine}/><div className={graphic.metricRow}><div><i/><b/></div><div><i/><b/></div><div><i/><b/></div></div><div className={graphic.interfacePanel}><div className={graphic.chartLine}><i/><i/><i/><i/><i/><i/></div><div className={graphic.chartRows}><i/><i/><i/></div></div></div></div></div><div className={graphic.deviceFoot}/></div><div className={`${graphic.floatBadge} ${graphic.badgeLeft}`}><Code2/><span>SOFTWARE</span></div><div className={`${graphic.floatBadge} ${graphic.badgeRight}`}><Database/><span>DATOS</span></div><div className={graphic.sceneLabel}><Globe2/><span>WEB</span><Smartphone/><span>MÓVIL</span><LayoutDashboard/><span>PANEL</span></div></div>
    <div className={styles.demoControls} role="group" aria-label="Explorar interfaces conceptuales">{views.map((view,i)=><button key={view.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{view.name}</button>)}</div>
    <p className={styles.demoNote} aria-live="polite">{views[active].detail} <span>Ejemplo conceptual.</span></p>
  </div>;
}
