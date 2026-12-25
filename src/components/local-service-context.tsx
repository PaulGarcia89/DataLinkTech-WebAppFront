import Link from "next/link";
import styles from "@/styles/local-service.module.css";

type Context = { title: string; intro: string; points: string[]; href: string; link: string; hash?: string };
const contexts: Record<string, Context> = {
  "soporte-it": {
    title: "Soporte IT para pequeñas empresas",
    intro: "Cuando un equipo, el correo o el punto de venta falla, revisamos el problema y acordamos el siguiente paso con tu negocio.",
    points: ["Diagnóstico de equipos, cuentas y conectividad.", "Revisión de problemas del POS y su conexión con la red.", "Asistencia remota o visita coordinada según la necesidad."],
    href: "/industrias/restaurantes/", link: "Ver soluciones para restaurantes",
  },
  "redes-e-infraestructura": {
    title: "WiFi empresarial y redes para tu negocio",
    intro: "Revisamos la cobertura, el cableado y los equipos de red para diseñar una conexión acorde con el espacio y la operación.",
    points: ["Diagnóstico de cobertura e interferencias.", "Redes separadas para equipos de trabajo, POS e invitados cuando el entorno lo permita.", "Configuración y documentación según el alcance acordado."],
    href: "/guias/wifi-restaurantes/", link: "Leer la guía de WiFi para restaurantes",
  },
  "seguridad-y-control": {
    title: "Instalación de cámaras de seguridad para empresas",
    intro: "Antes de proponer cámaras o cambios, revisamos las zonas que necesitas observar y si los equipos existentes pueden aprovecharse.",
    points: ["Revisión de ubicaciones, conectividad y cobertura.", "Configuración de acceso y grabación según los equipos.", "Orientación sobre privacidad, permisos y conservación de imágenes."],
    href: "/contacto/", link: "Consultar sobre cámaras de seguridad",
  },
  "ia-y-automatizacion": {
    title: "Automatización con IA para restaurantes y empresas",
    intro: "Exploramos tareas repetitivas como consultas, pedidos y reservas para definir un flujo que tu equipo pueda revisar.",
    points: ["Identificar consultas y pasos que se repiten.", "Revisar canales e integraciones disponibles antes de diseñar el flujo.", "Definir cuándo una persona debe revisar o responder."],
    href: "/industrias/restaurantes/", hash: "demo-restaurante", link: "Explorar la demostración para restaurantes",
  },
};

export function LocalServiceContext({ slug }: { slug: string }) {
  const context = contexts[slug];
  if (!context) return null;
  return <section className="plane plane-paper plane-tight" aria-labelledby="local-service-title">
    <div className={`container-narrow ${styles.content}`}>
      <p className="eyebrow">PARA TU NEGOCIO</p>
      <h2 id="local-service-title">{context.title}</h2>
      <p>{context.intro}</p>
      <ul>{context.points.map(point => <li key={point}>{point}</li>)}</ul>
      <Link className={styles.link} href={{ pathname: context.href, ...(context.hash ? { hash: context.hash } : {}) }}>{context.link} →</Link>
    </div>
  </section>;
}
