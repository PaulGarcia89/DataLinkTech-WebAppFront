import Link from "next/link";
import { ArrowUpRight, Wrench, Layers3, LifeBuoy, PanelsTopLeft } from "lucide-react";
import styles from "@/styles/engagement-options.module.css";

const options = [
  { title: "Servicios puntuales", description: "Ayuda para una necesidad concreta: instalaciones, reparaciones, cableado, cámaras, redes o asistencia tecnológica.", benefit: "Resuelve lo que necesitas hoy.", Icon: Wrench, href: "/contacto/", action: "Solicitar cotización" },
  { title: "Proyectos tecnológicos", description: "Software, aplicaciones, infraestructura, sitios web e integraciones con un alcance definido contigo.", benefit: "Avanza por etapas y con objetivos claros.", Icon: Layers3, href: "/contacto/", action: "Solicitar cotización" },
  { title: "Servicios administrados", description: "Consulta opciones de soporte, mantenimiento preventivo y automatización continua para tu operación.", benefit: "Explora acompañamiento según tus necesidades.", Icon: LifeBuoy, href: "/contacto/", action: "Solicitar cotización" },
  { title: "Software empresarial", description: "Explora los módulos de la plataforma y consulta la disponibilidad y modalidad de contratación para tu empresa.", benefit: "Conoce las opciones para personas e inventarios.", Icon: PanelsTopLeft, href: "/contacto/", action: "Solicitar demostración" },
];

export function EngagementOptions() {
  return <section className={styles.section} aria-labelledby="engagement-title"><div className={styles.wrap}>
    <div className={styles.heading}><p>FORMAS DE TRABAJAR CONTIGO</p><h2 id="engagement-title">Una solución para cada necesidad.</h2><p>Desde una reparación puntual hasta un proyecto o software para tu empresa. El alcance y las condiciones se acuerdan en cada propuesta.</p></div>
    <div className={styles.grid}>{options.map(({ title, description, benefit, Icon, href, action }, index) => <article className={styles.card} key={title}>
      <div className={styles.icon}><Icon size={26} aria-hidden="true" /></div><h3>{title}</h3><p>{description}</p><strong>{benefit}</strong><Link href={index === 3 ? { pathname: href, query: { service: "demo-saas" } } : href}>{action} <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </article>)}</div>
    <div className={styles.process}><h3>¿Cómo empezamos?</h3><p>Cuéntanos qué necesitas. Revisamos el alcance y te presentamos una propuesta con las condiciones aplicables antes de comenzar.</p></div>
  </div></section>;
}
