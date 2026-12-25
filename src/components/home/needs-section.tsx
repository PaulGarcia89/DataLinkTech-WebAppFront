import Link from "next/link";
import { ArrowUpRight, MonitorCog, Wifi, Cctv, Workflow, AppWindow, UsersRound } from "lucide-react";
import styles from "@/styles/customer-needs.module.css";

const needs = [
  { title: "Tengo problemas con mis computadoras.", hint: "Soporte y mantenimiento IT", href: "/soporte-it/", icon: MonitorCog },
  { title: "Necesito mejorar mi Internet y WiFi.", hint: "Redes y conectividad", href: "/redes-e-infraestructura/", icon: Wifi },
  { title: "Quiero instalar cámaras de seguridad.", hint: "Cámaras y control de acceso", href: "/seguridad-y-control/", icon: Cctv },
  { title: "Quiero automatizar mi negocio.", hint: "Inteligencia artificial y automatización", href: "/ia-y-automatizacion/", icon: Workflow },
  { title: "Necesito desarrollar una aplicación o página web.", hint: "Software a medida y diseño web", href: "/software-a-medida/", icon: AppWindow },
  { title: "Quiero gestionar empleados e inventarios.", hint: "Software empresarial", href: "/plataforma/", icon: UsersRound },
];

export function NeedsSection() {
  return <section className={styles.section} aria-labelledby="needs-heading">
    <div className={styles.layout}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>EMPIEZA POR TU NECESIDAD</p>
        <h2 id="needs-heading">¿Qué necesitas resolver?</h2>
        <p>Cuéntanos qué está frenando a tu empresa. Te ayudamos a encontrar el servicio o software adecuado.</p>
        <Link href="/contacto/">Solicitar evaluación tecnológica gratuita <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <div className={styles.visual} aria-hidden="true"><span/><span/><span/><span/><i/></div>
      </div>
      <div className={styles.list}>
        {needs.map(({ title, hint, href, icon: Icon }) => <Link key={title} href={href} className={styles.need}>
          <span className={styles.icon}><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
          <span className={styles.text}><strong>{title}</strong><span>{hint}</span></span>
          <ArrowUpRight className={styles.arrow} size={19} aria-hidden="true" />
        </Link>)}
        <p className={styles.note}>¿Buscas una página web? <Link href="/diseno-web/">Conoce el servicio de diseño web.</Link></p>
      </div>
    </div>
  </section>;
}
