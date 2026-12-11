# Fase 04 — Comparación de propuestas de hero

## Alcance y revisión

Tres propuestas funcionales se conservan en el Design Lab local. Tras la selección del cliente, la variante C se ha integrado en el hero de la página principal en español e inglés. El selector del laboratorio abre inicialmente A para comparar las opciones; no cambia la selección aprobada. Se mantienen el logo raster original derivado en fase 03, Graphite & Cobalt y tipografía de sistema/monoespaciada. Los diseños representan conceptos de ingeniería, no capturas ni funciones verificadas del SaaS.

Ejecutar en terminales separadas, desde la raíz:

```sh
./node_modules/.bin/next dev design-lab --hostname 127.0.0.1 --port 3101
npm run dev -- --hostname 127.0.0.1 --port 3102
```

Abrir [http://127.0.0.1:3101/design-lab/hero/](http://127.0.0.1:3101/design-lab/hero/). También hay un enlace desde `/design-lab/`. Los enlaces de servicio, producto e inicio apuntan intencionalmente al servidor local de la web en 3102, que debe estar activo. El selector ES/EN es específico de la muestra: las rutas de producción y el generador de traducciones no se han alterado.

## Diseño y comparación

| | Actual | A · Engineering Ecosystem | B · Technology in Motion | C · Digital Infrastructure |
|---|---|---|---|---|
| Composición | Hero oscuro con fotografía industrial, título y reserva | Editorial clara junto a un plano oscuro que utiliza geometría inspirada en el isotipo | Página editorial clara y una franja horizontal oscura con índice de capacidades y flujo | Plano oscuro con arquitectura por capas en perspectiva y exploración en la base |
| Visual | Fotografías | SVG con conexiones y siete indicadores de capacidad | Flujo de entrada, proceso y salida con señal de actividad | Capas de aplicaciones, inteligencia e infraestructura |
| Interacción | Acciones de reserva y plataforma | Selección de capacidades, indicador y descripción | Índice interactivo con etapa y descripción | Selección y resaltado de la capa correspondiente |
| Diferenciación comercial | Reserva y acceso a plataforma | Servicios y SaaS tienen acciones y recorridos diferenciados | Igual, con capacidades organizadas como índice editorial | Igual, con relación entre capas y servicios |
| Móvil | Fotografía y texto apilados | Texto y caminos preceden al diagrama | Índice en una columna | Capas y controles se apilan |

Las tres usan siete capacidades visibles: software, IA, automatización, infraestructura, redes, seguridad y soporte. Al seleccionarlas se actualizan estado, explicación y enlace al servicio correspondiente. Las conexiones se animan de forma discreta; `prefers-reduced-motion` las desactiva. En C las siete capacidades se agrupan en tres capas, por lo que la capa destaca la familia, no una función individual. El SaaS enlaza a la landing existente y no implica nuevas funciones.

**Evaluación cualitativa:** A es la más asociada al isotipo y hace explícita la idea de conexiones; B permite escanear las capacidades con mayor rapidez y usa menos superficie para el diagrama; C comunica arquitectura de manera más estructural, aunque puede sugerir un enfoque más técnico. Todas cambian sustancialmente fotografía, composición y jerarquía del diseño anterior. Son propuestas de estudio: la claridad en cinco segundos, la calidad percibida y la elección final requieren evaluación con personas y aprobación visual del cliente.

## Capturas

Las capturas originales y propuestas se realizaron con la misma ventana: escritorio 1440 × 900 y móvil 375 × 812. Los controles de comparación y la cabecera de ejemplo pertenecen al laboratorio, no al sitio definitivo.

- Antes: [escritorio](captures/04-before-desktop.jpg), [móvil](captures/04-before-mobile.jpg).
- A: [escritorio](captures/04-a-desktop.jpg), [móvil](captures/04-a-mobile.jpg).
- B: [escritorio](captures/04-b-desktop.jpg), [móvil](captures/04-b-mobile.jpg).
- C: [escritorio](captures/04-c-desktop.jpg), [móvil](captures/04-c-mobile.jpg).

Las capturas muestran la parte visible inicial; los controles y explicaciones de algunas propuestas quedan más abajo en móvil. No se han usado estadísticas ni testimonios.

## Verificación y límites

En navegador se comprobaron los selectores de variante y capacidad, enlaces a software/redes/seguridad/IA, cambio de idioma y el destino inglés; el menú de capacidades usa botones nativos con estado `aria-pressed`, foco visible y texto explicativo. A 375px, las tres muestras no mostraron desbordamiento horizontal de documento; también se comprobó C a 320px. Se guardaron capturas en escritorio y móvil. No se ha realizado una auditoría completa con lectores de pantalla, zoom, pruebas reales de rendimiento, ni un estudio de usuarios. No se afirma conformidad WCAG global.

Antes de la selección, los cambios se limitaron a `design-lab/app/design-lab/hero/page.tsx`, `design-lab/components/hero-lab.tsx`, `design-lab/styles/hero-lab.css`, el enlace en `design-lab/components/design-lab.tsx`, una copia local del logo para el servidor del laboratorio y este documento/capturas. En esa etapa de comparación no se modificaron el hero, SEO, rutas, contenidos, integraciones ni traducciones de producción. El uso del símbolo ® aún requiere comprobación por el responsable de marca antes de cualquier publicación, según `brand-guidelines.md`.

El comando `npm run build` se interrumpió tras quedar detenido en Turbopack durante este entorno; se utiliza el empaquetador webpack como validación alternativa sin modificar configuración. Los resultados finales de las comprobaciones se indican en el resumen de entrega.

## Integración de la variante C

El cliente seleccionó C. `src/components/home/infrastructure-hero.tsx` implementa el diagrama interactivo y los recorridos comerciales, con estilos aislados en `src/styles/infrastructure-hero.module.css`. `src/components/home/hero.tsx` conserva las secciones posteriores e incorpora el nuevo hero; el diccionario `src/i18n/en.json` contiene las traducciones del contenido nuevo. Las variantes del laboratorio permanecen disponibles para comparación.
