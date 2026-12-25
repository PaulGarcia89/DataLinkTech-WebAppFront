import Link from "next/link";
import { ArrowUpRight, Wrench, LifeBuoy, Workflow } from "lucide-react";
import styles from "@/styles/engagement-options.module.css";

const options = [
  { title: "Soporte para tu negocio", route: "Necesito resolver un problema", problem: "Una falla o instalación necesita atención.", deliverable: "Diagnóstico y trabajo puntual en soporte IT, WiFi, redes, POS, cámaras e instalaciones.", benefit: "Sin obligación de contratar una mensualidad.", Icon: Wrench, service: "soporte-it" },
  { title: "Mejora tecnológica", route: "Quiero mejorar mi tecnología", problem: "Tu negocio necesita mejorar su tecnología.", deliverable: "Revisamos tus herramientas y proponemos mejoras adaptadas a tu operación.", benefit: "El alcance se acuerda en cada propuesta.", Icon: LifeBuoy, service: "orientacion" },
  { title: "Automatización de procesos", route: "Quiero automatizar mi negocio", problem: "Las consultas y tareas repetitivas ocupan tiempo del equipo.", deliverable: "Automatización de atención, pedidos, reservas y procesos, con demostraciones y pilotos personalizados.", benefit: "Empezamos por el proceso que más importa a tu negocio.", Icon: Workflow, service: "ia-y-automatizacion" },
];

export function EngagementOptions() {
  return <section className={`${styles.section} plane plane-paper`} aria-labelledby="engagement-title"><div className={styles.wrap}>
    <div className={styles.heading}><p>ELIGE TU PUNTO DE PARTIDA</p><h2 id="engagement-title">Tres formas de avanzar con DataLink.</h2><p>Elige la necesidad que mejor describe tu negocio. La evaluación inicial de 30 minutos es gratuita.</p></div>
    <div className={styles.grid}>{options.map(({ title, route, problem, deliverable, benefit, Icon, service }) => <article className={styles.card} key={title}>
      <div className={styles.icon}><Icon size={26} aria-hidden="true" /></div><h3>{title}</h3><p>{problem}</p><p>{deliverable}</p><strong>{benefit}</strong><Link href={{ pathname: "/contacto/", query: { service } }}>{route} <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </article>)}</div>
    <div className={styles.process}><h3>Cotización personalizada</h3><p>Evaluación → propuesta personalizada → implementación → soporte. El alcance se define según las necesidades de tu negocio.</p></div>
  </div></section>;
}
