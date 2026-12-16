import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { showcase } from "./content";
import { SoftwareDemo } from "./software-demo";
import { AutomationVisual, NetworkVisual, SecurityVisual, WebVisual, SupportVisual, MarketingVisual, ProductivityVisual } from "./visuals";
import styles from "@/styles/services-showcase.module.css";
import { Reveal } from "@/components/reveal";

const visuals = { security: SecurityVisual, web: WebVisual, support: SupportVisual, marketing: MarketingVisual, productivity: ProductivityVisual };
function ServiceCopy({ service }: {service: typeof showcase[number]}) {return <div className={styles.copy}><span className={styles.eyebrow}>{service.label}</span><h3>{service.title}</h3><p>{service.description}</p><p className={styles.benefit}>{service.benefit}</p><Link href={service.href}>Conocer servicio <ArrowUpRight size={17} aria-hidden="true"/></Link></div>}
export function ServicesShowcase(){return <section id="servicios" className={styles.showcase} aria-labelledby="services-showcase-heading"><div className={styles.wrap}>
  <header className={styles.heading}><span className={styles.eyebrow}>SERVICIOS PROFESIONALES</span><div><h2 id="services-showcase-heading">Servicios para que tu empresa siga funcionando.</h2><p>Desde desarrollar software hasta mantener tus equipos y redes: elige la ayuda que necesitas.</p></div><Link href="/soluciones/">Explorar servicios <ArrowUpRight size={18} aria-hidden="true"/></Link></header>
  <Reveal as="article" variant="fade-up" className={`${styles.feature} ${styles.software}`}><ServiceCopy service={showcase[0]}/><SoftwareDemo/></Reveal>
  <Reveal as="article" variant="fade-up" className={`${styles.feature} ${styles.automation}`}><ServiceCopy service={showcase[1]}/><AutomationVisual/></Reveal>
  <Reveal as="article" variant="fade-up" className={`${styles.feature} ${styles.networkFeature}`}><ServiceCopy service={showcase[2]}/><NetworkVisual/></Reveal>
  <div className={styles.moreHeading}><span className={styles.eyebrow}>MÁS SERVICIOS</span><h2>Más formas de apoyar a tu negocio.</h2><p>Protege tus instalaciones, mejora tu presencia digital y recibe soporte para tus equipos.</p></div>
  <div className={styles.more}>{showcase.slice(3).map((service,i)=>{const Visual=visuals[service.id as keyof typeof visuals]; return <Reveal as="article" key={service.id} variant="fade-up" delay={i % 2 * 80} className={`${styles.moreItem} ${styles[service.id]}`}><ServiceCopy service={service}/><Visual/></Reveal>})}</div>
  <p className={styles.disclaimer}>Visualizaciones conceptuales. Las funciones y el alcance se definen para cada proyecto.</p>
</div></section>}
