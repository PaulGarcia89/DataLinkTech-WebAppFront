import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { landingPages, type LandingKey } from "@/lib/service-landing";
import { InteractiveDiagram } from "./interactive-diagram";
import styles from "@/styles/service-landing.module.css";
export function ServiceHero({slug}:{slug:LandingKey}){const page=landingPages[slug];return <>
 <section className={styles.hero} data-theme={page.theme} aria-labelledby="service-landing-title"><div className={styles.layout}>
  <div className={styles.copy}><nav aria-label="Ruta de navegación"><Link href="/soluciones/">Soluciones</Link><span aria-hidden="true"> / </span>{page.eyebrow}</nav><p className={styles.kicker}>{page.index} / {page.eyebrow}</p><h1 id="service-landing-title">{page.title}</h1><p className={styles.lead}>{page.description}</p><Link className={styles.cta} href={{pathname:"/contacto/",query:{service:slug}}}>{page.action}<ArrowUpRight size={17} aria-hidden="true"/></Link></div>
  <InteractiveDiagram label={page.diagram} steps={page.steps} scenarios={page.scenarios} note={page.note} theme={page.theme}/>
 </div></section>
 {slug==="software-a-medida"&&<section className={styles.process}><div className={styles.processInner}><p>DEL PROBLEMA AL PRODUCTO</p><h2>Un proceso claro, de principio a fin.</h2><ol>{["Diagnóstico","Diseño UX/UI","Arquitectura","Desarrollo","Pruebas","Implementación","Soporte"].map((stage,i)=><li key={stage}><span>0{i+1}</span>{stage}</li>)}</ol><p>El alcance, las entregas y las responsabilidades se acuerdan para cada proyecto.</p></div></section>}
 </>}
