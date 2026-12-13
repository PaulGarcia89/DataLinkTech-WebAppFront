"use client";
import { useState } from "react";
import { Router, Server, ShieldCheck, Wifi, Laptop, Globe2, Inbox, Database, BrainCircuit, UserRoundCheck, Workflow } from "lucide-react";
import styles from "@/styles/services-showcase.module.css";
export { SecurityVisual, WebVisual, SupportVisual, MarketingVisual, ProductivityVisual } from "./service-graphics";
import graphic from "@/styles/showcase-graphics.module.css";

const steps = [
  {name:"Entrada", detail:"Una consulta o un dato inicia el flujo."},
  {name:"Procesamiento", detail:"La información se organiza para su análisis."},
  {name:"IA", detail:"La inteligencia artificial apoya el proceso."},
  {name:"Revisión", detail:"Las decisiones importantes requieren revisión humana."},
  {name:"Acción", detail:"El flujo continúa según el alcance acordado."},
] as const;
const stepIcons = [Inbox, Database, BrainCircuit, UserRoundCheck, Workflow] as const;
export function AutomationVisual(){const [active,setActive]=useState(0);return <div className={styles.flow} aria-label="Proceso conceptual de automatización"><span className={styles.graphLabel}>FLUJO / EJEMPLO CONCEPTUAL</span><div className={graphic.automationScene}><div className={graphic.automationGrid} aria-hidden="true"/><div className={graphic.automationHalo} aria-hidden="true"/><div className={graphic.automationSteps} role="group" aria-label="Explorar etapas del proceso">{steps.map((step,i)=>{const Icon=stepIcons[i];return <button key={step.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><span className={graphic.stepIndex}>0{i+1}</span><span className={graphic.stepIcon}><Icon size={22} aria-hidden="true"/></span><b>{step.name}</b></button>})}</div><svg className={graphic.flowConnections} viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path d="M60 60 H540"/><path key={active} className={graphic.flowPulse} d="M60 60 H540"/></svg></div><div className={graphic.flowDetail} aria-live="polite"><span>0{active+1} / 05</span><div><strong>{steps[active].name}</strong><p>{steps[active].detail}</p></div></div><p className={graphic.flowDisclaimer}>La revisión y el alcance se definen para cada proceso.</p></div>}

export function NetworkVisual(){return <div className={styles.network} aria-label="Diagrama conceptual de red empresarial"><span className={styles.graphLabel}>RED / ESQUEMA CONCEPTUAL</span><div className={styles.networkLine}><div><Globe2/><span>Internet</span></div><i>—</i><div><ShieldCheck/><span>Firewall</span></div><i>—</i><div><Router/><span>Switch</span></div></div><div className={styles.networkBranches}><div><Server/><span>Servidores</span></div><div><Wifi/><span>Wi-Fi</span></div><div><Laptop/><span>Equipos</span></div></div></div>}
