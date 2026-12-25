import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { siteUrl } from "@/lib/content";
import { EngineeringEcosystem } from "@/components/corporate/engineering-ecosystem";
import styles from "@/styles/corporate-about.module.css";

export const metadata = pageMetadata(
  "Nosotros — conectamos tecnología y negocio",
  "DataLink Tech Corp conecta IA, software, infraestructura, seguridad y soporte para negocios de Florida, con un solo aliado tecnológico.",
  "/nosotros/",
);

export default function About() {
  return <>
    <StructuredData data={{"@context":"https://schema.org","@type":"AboutPage","@id":`${new URL("/nosotros/",siteUrl).href}#webpage`,url:new URL("/nosotros/",siteUrl).href,name:"Acerca de DataLink Tech Corp",mainEntity:{"@id":`${siteUrl}/#organization`},isPartOf:{"@id":`${siteUrl}/#website`}}}/>
    <section className={styles.hero}><div className={styles.inner}><div className={styles.heroGrid}><div><p className={styles.eyebrow}>DATALINK TECH CORP / NOSOTROS</p><h1>Las ideas crecen cuando todo está conectado.</h1><p className={styles.heroLead}>Unimos software, inteligencia e infraestructura para abordar los desafíos tecnológicos de las empresas.</p><div className={styles.heroActions}><Link href="/soluciones/">Conocer nuestras soluciones <span aria-hidden="true">↗</span></Link><Link href="/contacto/">Hablemos de tu proyecto <span aria-hidden="true">↗</span></Link></div></div><div className={styles.heroArt} aria-hidden="true"><div className={styles.artLabel}><span>SYSTEMS / THINKING</span><span>DL — 01</span></div><div className={styles.artCore}><span>IDEAS</span><i/><span>CONEXIÓN</span><i/><span>CRECIMIENTO</span></div><div className={styles.artFooter}><span>DATA / LINK / TECH</span><span>01 — 05</span></div></div></div><div className={styles.heroBottom}><span>IDEAS CONECTADAS A TU CRECIMIENTO</span><span>INGENIERÍA · SOFTWARE · INFRAESTRUCTURA</span></div></div></section>
    <section className={styles.statement}><div className={`${styles.inner} ${styles.statementGrid}`}><p className={styles.eyebrow}>01 / NUESTRA PERSPECTIVA</p><div><h2>La tecnología tiene sentido cuando responde a una necesidad.</h2><p>En DataLink Tech Corp reunimos distintas áreas de conocimiento para pensar las soluciones como parte de un sistema: las personas, la información, los procesos y la infraestructura que los conecta.</p><div className={styles.statementLinks}><Link href="/soluciones/">Servicios tecnológicos ↗</Link><Link href="/plataforma/">Conocer la plataforma ↗</Link></div></div></div></section>
    <section className={styles.statement}><div className={styles.inner}><p className={styles.eyebrow}>FUNDADOR</p><h2>Paul García</h2><p>Ingeniero de sistemas y fundador de DataLink Corporation.</p></div></section>
    <EngineeringEcosystem />
    <section className={styles.approach}><div className={`${styles.inner} ${styles.approachGrid}`}><div><p className={styles.eyebrow}>03 / NUESTRA PERSPECTIVA</p><h2>De una necesidad a un siguiente paso.</h2><p>Un punto de partida para conversar sobre el alcance y las prioridades de cada proyecto.</p></div><ol><li><span>01</span><div><h3>Comprender</h3><p>Explorar el contexto y la necesidad del negocio.</p></div></li><li><span>02</span><div><h3>Diseñar</h3><p>Definir una dirección tecnológica acorde al problema.</p></div></li><li><span>03</span><div><h3>Conectar</h3><p>Relacionar las herramientas y los componentes de la solución.</p></div></li><li><span>04</span><div><h3>Acompañar</h3><p>Conversar sobre implementación, validación y soporte según el alcance acordado.</p></div></li></ol></div></section>
    <section className={styles.contact}><div className={`${styles.inner} ${styles.contactGrid}`}><p className={styles.eyebrow}>04 / SIGUIENTE PASO</p><div><h2>Hablemos de lo que quieres conectar.</h2><p>Comparte tu idea o necesidad y exploremos una dirección para tu proyecto.</p><Link href="/contacto/">Ir a contacto <span aria-hidden="true">↗</span></Link></div></div></section>
  </>;
}
