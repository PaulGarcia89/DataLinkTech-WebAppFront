import { CustomQuote } from "@/components/custom-quote";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  FileCheck2,
  GraduationCap,
  ScanLine,
  UtensilsCrossed,
  Package,
  Building2,
} from "lucide-react";
import { PlatformProductIntro } from "@/components/platform-product-intro";
import { CTA } from "@/components/footer";
import { PlatformExplorer } from "@/components/platform-explorer";
import { PlatformConfigurator } from "@/components/platform-configurator";
import { StructuredData } from "@/components/structured-data";
import { platformModules } from "@/lib/platform-modules";
import { enabledPlatformModules } from "@/lib/platform-enabled";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import styles from "@/styles/platform.module.css";

export const metadata = pageMetadata(
  "Módulos para conectar personas y operación",
  "Explora los módulos de gestión de DataLink: reclutamiento, personal, capacitación, productividad, inventarios y empresas. Solicita una demostración.",
  "/plataforma/",
);
const icons = {
  BriefcaseBusiness,
  Users,
  FileCheck2,
  GraduationCap,
  ScanLine,
  UtensilsCrossed,
  Package,
  Building2,
};

export default function PlatformPage() {
  return (
    <div className={styles.page}>
      <StructuredData
        data={breadcrumbSchema([{ name: "Plataforma", path: "/plataforma/" }])}
      />
      <PlatformProductIntro />
      <section className={`container ${styles.catalog}`} aria-labelledby="enabled-modules-title">
        <p className={styles.kicker}>MÓDULOS DE LA PLATAFORMA</p>
        <h2 id="enabled-modules-title">Una plataforma para distintas áreas de tu negocio.</h2>
        <p className={styles.intro}>Estos módulos están habilitados en la configuración actual de DataLink Tech Corp. Las opciones para tu empresa dependen de la configuración y los permisos acordados.</p>
        <ul className={styles.enabledList}>{enabledPlatformModules.map((name, index) => <li key={name}><span>{name}</span><Link href={{pathname:"/contacto/",query:{service:"demo-saas",modules:String(index)}}}>Solicitar demostración <ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>
        <p className={styles.intro}>Personas y Administración son secciones base cuyo acceso puede depender de los permisos y del contexto administrativo.</p>
      </section>
      <p className={styles.validationNotice}>Las vistas siguientes son ejemplos ilustrativos; las funciones específicas y el alcance para tu empresa se confirman durante la demostración.</p>
      <PlatformExplorer />
      <section
        className={`container ${styles.catalog}`}
        id="modulos"
        aria-labelledby="catalog-title"
      >
        <p className={styles.kicker}>ELIGE TU PUNTO DE PARTIDA</p>
        <h2 id="catalog-title">Explora las áreas de la plataforma.</h2>
        <p className={styles.intro}>
          Revisamos contigo el alcance, los permisos y las integraciones antes
          de definir la implementación.
        </p>
        <div className={styles.cards}>
          {platformModules.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.id} id={item.id} className={styles.card}>
                <div className={styles.cardTop}>
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                  <span>0{index + 1}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <p className={styles.note}>{item.note}</p>
                <a href="#propuesta" className={styles.cardLink}>Solicitar demostración <ArrowUpRight size={17} aria-hidden="true" /></a>
              </article>
            );
          })}
        </div>
      </section>
      <PlatformConfigurator />
      <section className={styles.implementation} id="como-funciona">
        <div className="container">
          <p className={styles.kicker}>IMPLEMENTACIÓN CON CONTEXTO</p>
          <h2>Primero tu proceso. Después la configuración.</h2>
          <div className={styles.process}>
            <div>
              <h3>1. Conocer tu operación</h3>
              <p>Revisamos tus herramientas, equipos y prioridades.</p>
            </div>
            <div>
              <h3>2. Definir los módulos</h3>
              <p>Acordamos funciones, accesos, datos e integraciones.</p>
            </div>
            <div>
              <h3>3. Validar el recorrido</h3>
              <p>Comprobamos el flujo acordado antes de ponerlo en uso.</p>
            </div>
          </div>
          <div className={styles.faq} id="preguntas">
            <h2>Antes de empezar</h2>
            <details>
              <summary>¿Puedo empezar con un solo módulo?</summary>
              <p>
                Podemos definir un alcance inicial por área. La propuesta debe
                confirmar dependencias, módulos habilitados y configuración
                necesaria.
              </p>
            </details>
            <details>
              <summary>¿Estas vistas muestran mi información?</summary>
              <p>
                No. Son esquemas explicativos con contenido ilustrativo. Esta
                página comercial no accede a cuentas, cámaras ni datos del SaaS.
              </p>
            </details>
            <details>
              <summary>¿Qué se necesita para implementarlo?</summary>
              <p>
                Revisamos procesos, usuarios, permisos, información disponible e
                integraciones. La disponibilidad y el alcance final se confirman
                en la propuesta.
              </p>
            </details>
            <details>
              <summary>¿Cómo solicito una demostración del software?</summary>
              <p>Selecciona tus áreas de interés y completa el formulario de contacto. Así podremos preparar una conversación centrada en el producto y tus necesidades.</p>
            </details>
            <details>
              <summary>¿Cómo se contrata y qué soporte incluye?</summary>
              <p>La propuesta detallará las condiciones comerciales, la implementación y el soporte aplicables a tu empresa.</p>
            </details>
          </div>
          <Link className="link-arrow" href="/contacto/">
            Contacto <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CustomQuote service="demo-saas" />
      <CTA
        title="¿Qué módulo necesita tu negocio?"
        copy="Reserva una conversación para revisar tus procesos y preparar una demostración centrada en tus necesidades."
      />
    </div>
  );
}
