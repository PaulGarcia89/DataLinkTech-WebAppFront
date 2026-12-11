"use client";
import { useState } from "react";
import { Camera, Monitor, Router, Server, ShieldCheck, Smartphone, Wifi, Laptop, ScanLine, Globe2, Wrench, Mail, ChartNoAxesCombined, LockKeyhole } from "lucide-react";
import styles from "@/styles/services-showcase.module.css";

const steps = [
  {name:"Entrada", detail:"Una consulta o un dato inicia el flujo."},
  {name:"Procesamiento", detail:"La información se organiza para su análisis."},
  {name:"IA", detail:"La inteligencia artificial apoya el proceso."},
  {name:"Revisión", detail:"Las decisiones importantes requieren revisión humana."},
  {name:"Acción", detail:"El flujo continúa según el alcance acordado."},
] as const;
export function AutomationVisual(){const [active,setActive]=useState(0);return <div className={styles.flow} aria-label="Proceso conceptual de automatización"><span className={styles.graphLabel}>FLUJO / EJEMPLO CONCEPTUAL</span><div className={styles.flowSteps} role="group" aria-label="Explorar etapas del proceso">{steps.map((step,i)=><button key={step.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><span>0{i+1}</span><b>{step.name}</b>{i<4&&<i aria-hidden="true">→</i>}</button>)}</div><p aria-live="polite">{steps[active].detail}</p><p>La revisión y el alcance se definen para cada proceso.</p></div>}

export function NetworkVisual(){return <div className={styles.network} aria-label="Diagrama conceptual de red empresarial"><span className={styles.graphLabel}>RED / ESQUEMA CONCEPTUAL</span><div className={styles.networkLine}><div><Globe2/><span>Internet</span></div><i>—</i><div><ShieldCheck/><span>Firewall</span></div><i>—</i><div><Router/><span>Switch</span></div></div><div className={styles.networkBranches}><div><Server/><span>Servidores</span></div><div><Wifi/><span>Wi-Fi</span></div><div><Laptop/><span>Equipos</span></div></div></div>}
export function SecurityVisual(){return <div className={`${styles.miniVisual} ${styles.security}`} aria-label="Esquema de cámaras y acceso"><div><Camera/><span>Cámaras</span></div><div className={styles.crosshair} aria-hidden="true"><i/><i/></div><div><LockKeyhole/><span>Acceso</span></div></div>}
export function WebVisual(){return <div className={`${styles.miniVisual} ${styles.devices}`} aria-label="Diseño adaptable a diferentes pantallas"><div><Monitor/><span>Escritorio</span></div><div><Laptop/><span>Tablet</span></div><div><Smartphone/><span>Móvil</span></div></div>}
export function SupportVisual(){return <div className={`${styles.miniVisual} ${styles.supportVisual}`} aria-label="Diagnóstico y asistencia tecnológica"><div><Monitor/><span>Equipos</span></div><span aria-hidden="true">→</span><div><Wrench/><span>Diagnóstico</span></div><span aria-hidden="true">→</span><div><ShieldCheck/><span>Asistencia</span></div></div>}
export function MarketingVisual(){return <div className={`${styles.miniVisual} ${styles.marketingVisual}`} aria-label="De campañas a seguimiento comercial"><div><Globe2/><span>Campañas</span></div><span aria-hidden="true">→</span><div><Mail/><span>Contacto</span></div><span aria-hidden="true">→</span><div><ChartNoAxesCombined/><span>Seguimiento</span></div></div>}
export function ProductivityVisual(){return <div className={`${styles.miniVisual} ${styles.vision}`} aria-label="Cámaras y análisis conceptual de procesos"><div className={styles.visionFrame}><Camera/><span className={styles.visionBox}/><ScanLine/></div><div><span>Cámaras</span><span>→</span><span>Eventos</span><span>→</span><span>Revisión</span></div></div>}
