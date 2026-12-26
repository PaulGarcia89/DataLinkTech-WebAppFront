export const siteUrl = "https://www.datalinkcorporation.com";

export const contact = {
  email: "info@datalinkcorporation.com",
  phone: "+1 (786) 402-2741",
  tel: "+17864022741",
  whatsapp: "https://wa.me/17864022741",
  region: "Miami · Florida",
};

export const brand = {
  name: "DataLink Tech Corp",
  descriptor: "Tecnología que impulsa tu negocio",
  claim: "Ideas en acción. Negocios en crecimiento.",
  chainLabel: "DATOS · CONEXIÓN · INTELIGENCIA · CRECIMIENTO",
};

/** Los seis servicios de DataLink, en el orden en que se presentan. */
export const services = [
  {
    slug: "ia-y-automatizacion",
    index: "01",
    name: "IA y Automatización",
    nav: "IA y Automatización",
    tag: "INTELIGENCIA APLICADA",
    promise: "Menos tareas repetitivas. Más capacidad para crecer.",
    description:
      "Conectamos tus herramientas y llevamos la inteligencia artificial a procesos concretos de tu operación: atender consultas, clasificar información y resolver pasos que hoy consumen horas de tu equipo.",
    icon: "ai",
    capabilities: [
      {
        title: "Asistentes de IA",
        copy: "Atención de consultas frecuentes, reservas y seguimiento, en el canal donde ya te escriben tus clientes.",
      },
      {
        title: "Automatización de flujos",
        copy: "Tareas encadenadas entre tus sistemas: registrar, notificar, agendar y actualizar sin intervención manual.",
      },
      {
        title: "Integración de datos",
        copy: "Herramientas que dejan de trabajar por separado y comparten la misma información.",
      },
    ],
    shifts: [
      [
        "Consultas repetidas una por una",
        "Respuestas automatizadas según el flujo acordado",
      ],
      ["Datos copiados entre sistemas", "Información sincronizada"],
      ["Seguimiento dependiente de la memoria", "Procesos que no se olvidan"],
    ],
  },
  {
    slug: "marketing-digital",
    index: "02",
    name: "Marketing Digital",
    nav: "Marketing Digital",
    tag: "CRECIMIENTO DIGITAL",
    promise: "Que las personas correctas te encuentren.",
    description:
      "Construimos una presencia digital coherente con tu marca y una estrategia enfocada en generar oportunidades reales de negocio, con seguimiento de lo que funciona y lo que no.",
    icon: "growth",
    capabilities: [
      {
        title: "Presencia y marca",
        copy: "Identidad, sitio web y perfiles con un mismo lenguaje en todos los puntos de contacto.",
      },
      {
        title: "Campañas y contenido",
        copy: "Publicidad y contenido dirigidos al público y la zona donde tu negocio quiere crecer.",
      },
      {
        title: "Analítica y conversión",
        copy: "Medición del recorrido del cliente para decidir con datos dónde invertir el siguiente esfuerzo.",
      },
    ],
    shifts: [
      ["Publicaciones sin una línea clara", "Un mensaje reconocible"],
      [
        "Presupuesto repartido a ciegas",
        "Inversión enfocada en lo que responde",
      ],
      ["Contactos que se pierden", "Oportunidades con seguimiento"],
    ],
  },
  {
    slug: "software-a-medida",
    index: "03",
    name: "Software a Medida",
    nav: "Software a Medida",
    tag: "DESARROLLO CON PROPÓSITO",
    promise: "Tu forma de trabajar, convertida en software.",
    description:
      "Diseñamos aplicaciones web, portales e integraciones que responden a los procesos reales de tu empresa, con una base preparada para evolucionar a medida que el negocio cambia.",
    icon: "code",
    capabilities: [
      {
        title: "Aplicaciones y portales",
        copy: "Herramientas internas, paneles de control y portales para clientes o equipos.",
      },
      {
        title: "Integraciones",
        copy: "Puentes entre el software que ya usas: POS, contabilidad, inventario, CRM.",
      },
      {
        title: "Interfaz y experiencia",
        copy: "Pantallas que el equipo entiende sin manual y que reducen los errores de captura.",
      },
    ],
    shifts: [
      ["Hojas de cálculo compartidas", "Un sistema con una sola verdad"],
      ["Procesos atados a una persona", "Procesos documentados en el software"],
      ["Herramientas que no se hablan", "Sistemas integrados"],
    ],
  },
  {
    slug: "redes-e-infraestructura",
    index: "04",
    name: "Redes e Infraestructura",
    nav: "Redes e Infraestructura",
    tag: "CONEXIÓN Y CONTINUIDAD",
    promise: "La base sólida de un negocio conectado.",
    description:
      "Planificamos e instalamos la infraestructura sobre la que se apoya todo lo demás: red cableada y Wi-Fi, servidores y equipos, pensados para el espacio físico y el crecimiento de tu operación.",
    icon: "network",
    capabilities: [
      {
        title: "Diseño e instalación de red",
        copy: "Cableado estructurado, switches y segmentación planificados según el local y su uso.",
      },
      {
        title: "Wi-Fi empresarial",
        copy: "Cobertura estable para el equipo, los equipos de punto de venta y la red de invitados.",
      },
      {
        title: "Servidores y equipos",
        copy: "Configuración de servidores, almacenamiento y estaciones de trabajo con criterio de continuidad.",
      },
    ],
    shifts: [
      ["Red improvisada por tramos", "Una instalación documentada"],
      ["Zonas sin cobertura", "Conectividad estable en todo el local"],
      ["Caídas sin explicación", "Una base que se puede diagnosticar"],
    ],
  },
  {
    slug: "seguridad-y-control",
    index: "05",
    name: "Seguridad y Control",
    nav: "Seguridad y Control",
    tag: "PROTECCIÓN INTEGRAL",
    promise: "Más visibilidad. Mayor tranquilidad.",
    description:
      "Integramos videovigilancia, control de acceso y protección de la información para que sepas qué ocurre en tu negocio y quién puede llegar a cada recurso, dentro y fuera del local.",
    icon: "shield",
    capabilities: [
      {
        title: "Videovigilancia",
        copy: "Cámaras y monitoreo con acceso remoto, planificados por zonas de riesgo reales.",
      },
      {
        title: "Control de acceso",
        copy: "Quién entra al local y quién entra a los sistemas: puertas, usuarios y permisos.",
      },
      {
        title: "Respaldos y protección",
        copy: "Copias de seguridad, cuentas protegidas y criterios básicos de ciberseguridad.",
      },
    ],
    shifts: [
      ["Grabaciones que nadie revisa", "Monitoreo con acceso remoto"],
      ["Contraseñas compartidas", "Accesos con responsable"],
      ["Información sin respaldo", "Copias verificadas"],
    ],
  },
  {
    slug: "soporte-it",
    index: "06",
    name: "Soporte IT",
    nav: "Soporte IT",
    tag: "ACOMPAÑAMIENTO TECNOLÓGICO",
    promise: "Tu equipo avanza. Nosotros te acompañamos.",
    description:
      "Resolvemos incidencias, mantenemos los equipos y planificamos mejoras para que la tecnología deje de interrumpir el trabajo diario. Soporte remoto y presencial en Florida.",
    icon: "support",
    capabilities: [
      {
        title: "Resolución de incidencias",
        copy: "Diagnóstico y solución de fallas de equipos, red, correo y sistemas de punto de venta.",
      },
      {
        title: "Mantenimiento preventivo",
        copy: "Revisiones periódicas, actualizaciones y limpieza para evitar la falla antes de que ocurra.",
      },
      {
        title: "Asesoría continua",
        copy: "Un punto de contacto que conoce tu operación y te acompaña al decidir el siguiente paso.",
      },
    ],
    shifts: [
      ["Un proveedor distinto por problema", "Un solo aliado tecnológico"],
      ["Reaccionar cuando ya se detuvo todo", "Prevenir con revisiones"],
      ["Explicar el negocio cada vez", "Alguien que ya lo conoce"],
    ],
  },
] as const;

export type Service = (typeof services)[number];

/** Cadena de valor de la marca: el hilo conductor del sitio. */
export const chain = [
  {
    key: "datos",
    label: "Datos",
    copy: "Todo lo que tu negocio ya genera: ventas, consultas, equipos, clientes.",
  },
  {
    key: "conexion",
    label: "Conexión",
    copy: "Sistemas, red y herramientas trabajando como una sola pieza.",
  },
  {
    key: "inteligencia",
    label: "Inteligencia",
    copy: "Automatización e IA aplicadas donde realmente ahorran tiempo.",
  },
  {
    key: "crecimiento",
    label: "Crecimiento",
    copy: "Capacidad liberada para atender mejor y vender más.",
  },
] as const;

/** Sectores con los que trabaja DataLink. */
export const sectors = [
  {
    slug: "warehouse",
    name: "Warehouse y logística",
    copy: "Visión artificial aplicada al flujo de materiales, tiempos de ciclo y conteo de unidades.",
    points: [
      "Cámaras e IA",
      "Flujo operativo",
      "Tiempos de ciclo",
      "Conteo de unidades",
    ],
    href: "/industrias/warehouse/",
    icon: "office",
  },
  {
    slug: "restaurantes",
    name: "Restaurantes y hospitalidad",
    copy: "Punto de venta, reservas, Wi-Fi de salón, cámaras y respuesta automática a los mensajes que llegan fuera de hora.",
    points: [
      "Sistemas POS",
      "Reservas y pedidos",
      "Wi-Fi e invitados",
      "Videovigilancia",
    ],
    href: "/industrias/restaurantes/",
    icon: "venue",
  },
  {
    slug: "comercio",
    name: "Comercio y negocios locales",
    copy: "Atención al cliente, control de inventario, seguimiento de oportunidades y presencia digital para la zona donde vendes.",
    points: [
      "Atención y ventas",
      "Inventario",
      "Presencia local",
      "Control de acceso",
    ],
    href: "/contacto/",
    icon: "store",
  },
  {
    slug: "oficinas",
    name: "Oficinas y empresas en crecimiento",
    copy: "Infraestructura ordenada, información compartida, software propio y un soporte que acompaña la expansión del equipo.",
    points: ["Red y servidores", "Software interno", "Respaldos", "Soporte IT"],
    href: "/contacto/",
    icon: "office",
  },
] as const;

/** Método de trabajo. */
export const method = [
  {
    step: "01",
    title: "Entender",
    copy: "Revisamos cómo trabaja tu negocio hoy, qué sistemas usas y dónde se pierde el tiempo.",
  },
  {
    step: "02",
    title: "Definir",
    copy: "Acordamos objetivos, prioridades y un alcance realista, con el orden de lo que conviene resolver primero.",
  },
  {
    step: "03",
    title: "Conectar",
    copy: "Implementamos, integramos y validamos con tu equipo, en etapas que no detienen la operación.",
  },
  {
    step: "04",
    title: "Acompañar",
    copy: "Quedamos como tu punto de contacto técnico para mantener, medir y planificar la siguiente mejora.",
  },
] as const;

/** Razones para elegir DataLink. */
export const pillars = [
  {
    title: "Un solo aliado",
    copy: "Software, redes, cámaras, marketing y soporte con un mismo interlocutor. Sin coordinar cinco proveedores que no se hablan entre sí.",
  },
  {
    title: "Criterio técnico",
    copy: "Perfil de ingeniería, datos y administración de sistemas. Las decisiones se toman con fundamento, no por catálogo.",
  },
  {
    title: "Presencia en Miami",
    copy: "Trabajo remoto y presencial en Florida, con atención en español e inglés.",
  },
  {
    title: "Tecnología que se entiende",
    copy: "Explicamos qué se instala, por qué y qué cambia en tu día a día. Sin dependencia de quien lo montó.",
  },
] as const;

export const navigation = [
  { href: "/plataforma/", label: "Plataforma" },
  { href: "/medicion-de-productividad/", label: "Productividad con IA" },
  { href: "/soluciones/", label: "Soluciones" },
  { href: "/industrias/", label: "Industrias" },
  { href: "/nosotros/", label: "Nosotros" },
  { href: "/contacto/", label: "Contacto" },
] as const;
