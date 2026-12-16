export const siteUrl = "https://www.datalinkcorporation.com";

export const contact = {
  email: "datalinkprotech@gmail.com",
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
    pricing: {
      setup: "Desde $2,500 USD",
      monthly: "Desde $400 USD/mes",
      note: "Incluye configuración de asistente, integración con 1 canal (WhatsApp/Telegram/Web) y 1,000 interacciones/mes. Canales e interacciones adicionales bajo cotización.",
    },
    notForYou: [
      "No tienes procesos definidos ni documentados",
      "Esperas que la IA resuelva sin dar acceso a tus datos y sistemas",
      "Buscas un chatbot genérico de $50/mes sin integración real",
    ],
    testimonial: {
      quote: "Recuperamos 18 reservas mensuales que perdíamos por no contestar el teléfono después de las 10 PM. El asistente gestiona reservas, pedidos y FAQs 24/7.",
      author: "Dueño, CasaViva (Coral Gables)",
      metric: "+18 reservas/mes · -85% tiempo WhatsApp",
    },
    faqs: [
      {
        q: "¿Cuánto cuesta automatizar reservas y FAQs?",
        a: "Desde $2,500 setup + $400/mes. Incluye 1,000 interacciones. ROI típico en 2-3 meses al recuperar reservas perdidas.",
      },
      {
        q: "¿La IA puede conectarse con mi POS/CRM actual?",
        a: "Sí, si tiene API o webhooks. Revisamos integraciones en la fase de diagnóstico. Mantenemos revisión humana en decisiones críticas.",
      },
      {
        q: "¿Puedo empezar solo con FAQs y luego agregar reservas?",
        a: "Sí. Diseñamos por fases. Fase 1: FAQs + clasificación. Fase 2: Reservas + pedidos. Fase 3: Integraciones profundas.",
      },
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
    pricing: {
      setup: "Desde $1,800 USD",
      monthly: "Desde $600 USD/mes",
      note: "Incluye auditoría, estrategia, sitio web/landing + gestión de campañas (Meta/Google). Gasto publicitario no incluido.",
    },
    notForYou: [
      "Esperas resultados garantizados en 30 días (SEO/orgánico no tiene plazos fijos)",
      "No tienes presupuesto separado para gasto publicitario (ads)",
      "Buscas solo 'publicar en redes' sin estrategia de conversión",
    ],
    testimonial: {
      quote: "Pasamos de publicar sin rumbo a tener un mensaje claro y campañas que medimos. Ahora sabemos exactamente qué canal trae clientes que pagan.",
      author: "Gerente, Restaurante Miami",
      metric: "Costo por lead -42% · Citas calificadas +3x",
    },
    faqs: [
      {
        q: "¿Puedo empezar sin pagar anuncios?",
        a: "Sí. Trabajamos claridad web, contenido útil, SEO técnico y presencia local. Los anuncios son opcionales; el orgánico no tiene plazos garantizados.",
      },
      {
        q: "¿Cómo se evalúan los resultados?",
        a: "Acordamos KPIs: consultas, reservas o ventas. Revisamos mensualmente con dashboard compartido (GA4 + CRM + Call tracking).",
      },
      {
        q: "¿Incluye el diseño web o es aparte?",
        a: "Incluido en el setup si necesitas landing/sitio nuevo. Si ya tienes web, optimizamos la existente.",
      },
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
    pricing: {
      setup: "Desde $8,000 USD",
      monthly: "Desde $800 USD/mes (mantenimiento + evoluciones)",
      note: "MVP en 8-12 semanas. Incluye discovery, diseño UX, desarrollo, pruebas y despliegue. Mantenimiento opcional.",
    },
    notForYou: [
      "Necesitas la app 'para ayer' sin tiempo para discovery y validación",
      "No tienes un dueño de producto interno que valide decisiones semanales",
      "Buscas una plantilla barata tipo WordPress/No-code sin lógica de negocio propia",
    ],
    testimonial: {
      quote: "Eliminamos 12 horas/semana de tareas administrativas manuales. Facturación, proyectos y CRM ahora están en un solo portal. Cero errores en 6 meses.",
      author: "Socio, Crece Consulting (Brickell)",
      metric: "-12h/sem admin · 0 errores facturación",
    },
    faqs: [
      {
        q: "¿Necesito reemplazar todos mis sistemas actuales?",
        a: "No necesariamente. Integramos lo que funciona (POS, contabilidad, CRM) y reemplazamos solo lo que frena tu operación.",
      },
      {
        q: "¿Qué define el costo y tiempo de desarrollo?",
        a: "Alcance, integraciones, usuarios, migración de datos y pruebas. Definimos entregables y fases antes de iniciar. MVP en 8-12 semanas.",
      },
      {
        q: "¿Quién valida que el software funciona como queremos?",
        a: "Tú (o tu dueño de producto) validas cada sprint. Entregamos demo cada 2 semanas. Sin sorpresas al final.",
      },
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
    pricing: {
      setup: "Desde $3,500 USD",
      monthly: "Desde $200 USD/mes (monitoreo + soporte)",
      note: "Incluye site survey, cableado, switches, APs, rack, configuración VLANs, documentación as-built. Monitoreo 24/7 opcional.",
    },
    notForYou: [
      "Solo quieres 'arreglar el Wi-Fi' sin revisar cableado, switches y diseño de red",
      "No tienes acceso al rack/local para instalación física",
      "Buscas el proveedor más barato de cableado sin documentación ni garantía",
    ],
    testimonial: {
      quote: "El Wi-Fi caía en hora pico y el POS se desconectaba. Ahora tenemos red segmentada (salón/cocina/invitados), cableado documentado y monitoreo 24/7. Cero caídas en 8 meses.",
      author: "Gerente, Restaurante Miami",
      metric: "0 caídas POS · Cobertura 100% salón/cocina",
    },
    faqs: [
      {
        q: "¿Se puede mejorar el Wi-Fi sin cambiar todos los equipos?",
        a: "A veces. Primero hacemos site survey: interferencias, canales, ubicación APs, cableado. A veces basta reubicar APs y cambiar switches. Si el cableado es CAT5e viejo, hay que renovarlo.",
      },
      {
        q: "¿Incluye el proveedor de internet?",
        a: "No. Trabajamos con tu ISP. Configuramos el router/firewall y la red interna. Te asesoramos qué plan contratar según tu operación.",
      },
      {
        q: "¿Qué pasa si se cae la red un sábado a las 8 PM?",
        a: "Con monitoreo 24/7 ($200/mes), recibimos alerta automática y accedemos remoto en <15 min. Si es hardware, coordinamos reemplazo next-business-day.",
      },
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
    pricing: {
      setup: "Desde $4,000 USD",
      monthly: "Desde $300 USD/mes (monitoreo + respaldos)",
      note: "Incluye cámaras IP, NVR, control acceso (2-4 puertas), firewall, respaldos 3-2-1, políticas acceso. Monitoreo eventos opcional.",
    },
    notForYou: [
      "Quieres cámaras 'para que se vea' sin definir zonas de riesgo ni quién monitorea",
      "No tienes política de respaldos ni estás dispuesto a implementar 3-2-1",
      "Buscas sistema 'plug-and-play' de Amazon sin configuración profesional",
    ],
    testimonial: {
      quote: "Teníamos cámaras que nadie revisaba. Ahora accedemos remoto, tenemos alertas de movimiento en zonas críticas y respaldos verificados. Sabemos quién entra y sale, y los datos están seguros.",
      author: "Dueño, Almacén Doral",
      metric: "Alertas tiempo real · Respaldos 3-2-1 verificados",
    },
    faqs: [
      {
        q: "¿Puedo usar mis cámaras actuales?",
        a: "Si son IP y soportan ONVIF/RTSP, sí. Las integramos al NVR. Si son analógicas o cerradas, recomendamos migración por fiabilidad.",
      },
      {
        q: "¿El control de acceso sirve para puertas y sistemas?",
        a: "Sí. Integramos cerraduras electrónicas (puertas) + SSO/MFA (sistemas). Un solo dashboard: quién entra al local y quién accede a qué datos.",
      },
      {
        q: "¿Los respaldos son automáticos y verificados?",
        a: "Sí. Regla 3-2-1: 3 copias, 2 medios distintos, 1 off-site. Verificamos integridad semanal. Restauramos prueba trimestral.",
      },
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
    pricing: {
      setup: "Desde $500 USD (auditoría inicial)",
      monthly: "Desde $800 USD/mes (SLA 4h + preventivo mensual + asesoría)",
      note: "Incluye helpdesk, monitoreo, parcheo, respaldos, revisiones trimestrales, roadmap tecnológico. Sin límite de tickets.",
    },
    notForYou: [
      "Solo llamas cuando algo se rompe y no quieres mantenimiento preventivo",
      "Tienes 5+ proveedores IT y no quieres consolidar en uno solo",
      "Buscas 'técnico por hora' sin SLA ni relación continua",
    ],
    testimonial: {
      quote: "Antes teníamos 3 proveedores: uno para red, otro para POS, otro para correo. Ahora un solo número, SLA 4h, y alguien que ya conoce nuestra operación. Tiempo de respuesta: <2h promedio.",
      author: "COO, Clínica Miami",
      metric: "SLA 4h cumplido · 1 solo proveedor · <2h respuesta",
    },
    faqs: [
      {
        q: "¿Qué incluye el plan mensual exactamente?",
        a: "Helpdesk ilimitado (tel/email/WhatsApp), monitoreo 24/7, parcheo OS/apps, respaldos verificados, revisión preventiva mensual, asesoría estratégica trimestral. Sin límite de tickets.",
      },
      {
        q: "¿Cubren hardware o solo software?",
        a: "Diagnosticamos todo. Si es hardware (disco, fuente, red), coordinamos reemplazo y garantía. Si es software, lo resolvemos remoto/presencial.",
      },
      {
        q: "¿Hay permanencia o contrato anual?",
        a: "Mes a mes. 30 días de aviso. Queremos que te quedes por el valor, no por contrato.",
      },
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
