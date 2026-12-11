"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import styles from "@/styles/service-landing.module.css";
import { ServiceArt } from "./service-art";
const subscribe=(callback:()=>void)=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)");m.addEventListener("change",callback);return()=>m.removeEventListener("change",callback)};
const snapshot=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const serverSnapshot=()=>true;
type Props={label:string;steps:readonly string[];scenarios:readonly string[];note:string;theme:string};
export function InteractiveDiagram({label,steps,scenarios,note,theme}:Props){
 const [scenario,setScenario]=useState(0);const [step,setStep]=useState(0);const [running,setRunning]=useState(false);const reduced=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
 useEffect(()=>{if(!running)return;const timer=window.setTimeout(()=>{if(step>=steps.length-1){setRunning(false);return}setStep(step+1)},650);return()=>window.clearTimeout(timer)},[running,step,steps.length]);
 function run(){if(reduced){setStep(steps.length-1);setRunning(false)}else{setStep(0);setRunning(true)}}
 return <div className={styles.diagram} data-visual={theme} aria-label={label}>
  <div className={styles.diagramHeader}><span>{label}</span><span>DL / {String(scenario+1).padStart(2,"0")}</span></div>
  <div className={styles.diagramBody}><ServiceArt theme={theme} scenario={scenario} step={step}/><div className={styles.scenarioGroup} role="group" aria-label="Seleccionar escenario">{scenarios.map((s,i)=><button type="button" key={s} aria-pressed={i===scenario} onClick={()=>{setScenario(i);setStep(0);setRunning(false)}}>{s}</button>)}</div>
  <div className={styles.nodes} role="group" aria-label="Explorar etapas">{steps.map((s,i)=><button type="button" key={s} aria-pressed={step===i} onClick={()=>{setStep(i);setRunning(false)}}><span>0{i+1}</span><b>{s}</b></button>)}</div>
  <div className={styles.diagramStatus} aria-live="polite"><span>{scenarios[scenario]}</span><strong>{steps[step]}</strong></div></div>
  <div className={styles.diagramFooter}><p>{note}</p>{theme==="automation"&&<button type="button" onClick={run}>Ejecutar simulación →</button>}</div>
 </div>
}
