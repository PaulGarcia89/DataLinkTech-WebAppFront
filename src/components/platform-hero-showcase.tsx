"use client";
import { useState } from "react";
import { ArrowUpRight, LayoutGrid, Users, Package, GraduationCap } from "lucide-react";
import styles from "@/styles/platform-identity.module.css";
const previews=[
 {name:"Personas", title:"Información del equipo", description:"Una forma de organizar la información de trabajo.", rows:["Perfil","Documentos","Seguimiento"], icon:Users},
 {name:"Reclutamiento", title:"Proceso de selección", description:"Una vista conceptual de las etapas de contratación.", rows:["Vacante","Candidatura","Entrevista"], icon:LayoutGrid},
 {name:"Capacitación", title:"Recorrido de aprendizaje", description:"Un ejemplo visual de formación organizada.", rows:["Contenido","Asignación","Revisión"], icon:GraduationCap},
 {name:"Inventarios", title:"Recursos y activos", description:"Una representación de información organizada.", rows:["Registro","Asignación","Seguimiento"], icon:Package},
] as const;
export function PlatformHeroShowcase(){const [active,setActive]=useState(0);const item=previews[active];const Icon=item.icon;return <div className={styles.product} aria-label="Vista conceptual de la plataforma">
 <div className={styles.productBar}><span><i/> DATALINK / PLATAFORMA</span><span>VISTA CONCEPTUAL</span></div>
 <div className={styles.productBody}><div className={styles.productRail} role="group" aria-label="Explorar vistas conceptuales">{previews.map((p,i)=>{const Glyph=p.icon;return <button key={p.name} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><Glyph size={16} aria-hidden="true"/><span>{p.name}</span><ArrowUpRight size={13} aria-hidden="true"/></button>})}</div>
 <div className={styles.productPanel} aria-live="polite"><div className={styles.productEyebrow}><Icon size={18} aria-hidden="true"/> EJEMPLO ILUSTRATIVO</div><h2>{item.title}</h2><p>{item.description}</p><div className={styles.exampleRows}>{item.rows.map((row,i)=><div key={row}><span>0{i+1}</span><b>{row}</b><i aria-hidden="true"/></div>)}</div><div className={styles.productFooter}>Sin datos reales · Disponibilidad por confirmar</div></div></div></div>}
