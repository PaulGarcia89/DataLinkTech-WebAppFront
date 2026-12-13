import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { showcase } from "./content";
import { SoftwareDemo } from "./software-demo";
import { AutomationVisual, NetworkVisual, SecurityVisual, WebVisual, SupportVisual, MarketingVisual, ProductivityVisual } from "./visuals";
import styles from "@/styles/services-showcase.module.css";
import { Reveal } from "@/components/reveal";

const visuals = { security: SecurityVisual, web: WebVisual, support: SupportVisual, marketing: MarketingVisual, productivity: ProductivityVisual };
function ServiceCopy({ service }: {service: typeof showcase[number]}) {return <div className={styles.copy}><span className={styles.eyebrow}>{service.index} / {service.label}</span><h3>{service.title}</h3><p>{service.description}</p><p className={styles.benefit}>{service.benefit}</p><Link href={service.href}>Conocer servicio <ArrowUpRight size={17} aria-hidden="true"/></Link></div>}
export function ServicesShowcase(){return <section id="servicios" className={styles.showcase} aria-labelledby="services-showcase-heading"><div className={styles.wrap}>
  <header className={styles.heading}><span className={styles.eyebrow}>CAPACIDADES / DATALINK</span><div><h2 id="services-showcase-heading">Tecnología diseñada<br/>para trabajar contigo.</h2><p>Del software a la infraestructura: conectamos las piezas que tu empresa necesita para avanzar.</p></div><Link href="/soluciones/">Ver todas las soluciones <ArrowUpRight size={18} aria-hidden="true"/></Link></header>
  <Reveal as="article" variant="fade-up" className={`${styles.feature} ${styles.software}`}><ServiceCopy service={showcase[0]}/><SoftwareDemo/></Reveal>
  <Reveal as="article" variant="fade-up" className={`${styles.feature} ${styles.automation}`}><ServiceCopy service={showcase[1]}/><AutomationVisual/></Reveal>
  <Reveal as="article" variant="fade-up" className={`${styles.feature} ${styles.networkFeature}`}><ServiceCopy service={showcase[2]}/><NetworkVisual/></Reveal>
  <div className={styles.moreHeading}><span className={styles.eyebrow}>MÁS CAPACIDADES / 04 — 08</span><h2>Una visión completa<br/>de tu operación.</h2><p>Soluciones específicas que trabajan mejor cuando están conectadas.</p></div>
  <div className={styles.more}>{showcase.slice(3).map((service,i)=>{const Visual=visuals[service.id as keyof typeof visuals]; return <Reveal as="article" key={service.id} variant="fade-up" delay={i % 2 * 80} className={`${styles.moreItem} ${styles[service.id]}`}><ServiceCopy service={service}/><Visual/></Reveal>})}</div>
  <p className={styles.disclaimer}>Visualizaciones conceptuales. Las funciones y el alcance se definen para cada proyecto.</p>
</div></section>}
