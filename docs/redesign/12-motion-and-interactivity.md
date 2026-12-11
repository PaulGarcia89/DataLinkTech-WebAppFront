# Fase 12A — Creative Motion Lab

## Alcance

Tres direcciones explorables en el servidor aislado `design-lab`, ruta `/design-lab/motion/`; no es una ruta pública ni indexable. Se mantiene el hero C aprobado, las páginas existentes y las integraciones. Los gráficos son conceptos, no capturas del SaaS ni evidencia de instalaciones reales. A se muestra inicialmente para facilitar la comparación, no constituye una selección del propietario.

## Auditoría y oportunidades

Evaluación de código y composiciones existentes, no pruebas de usuarios ni auditoría exhaustiva de cada ruta. Complejidad, impacto y costo son estimaciones, no mediciones.

| Página / sección | Observación y propuesta | Tecnología | Complejidad | Impacto | Costo esperado |
|---|---|---|---|---|---|
| Inicio / hero C | Capas seleccionables ya explican servicios; evaluar la propuesta A antes de alterar la composición aprobada. | SVG/CSS, controles | Media | Alto | Bajo–medio |
| Inicio / presentación de servicios | Varias secciones muestran paneles y diagramas; reducir patrones repetidos y adaptar visual por servicio. | SVG/CSS | Media | Alto | Bajo–medio |
| Inicio / componentes históricos en `editorial.css` | Se identificaron keyframes infinitos de flujo, imagen y resplandor; revisar visibilidad real, necesidad y pausa fuera de pantalla. | CSS, IntersectionObserver | Media | Medio | Medio a verificar |
| Servicios / `interactive-diagram` | Ya hay escenarios y movimiento reducido; revisar temporizadores, estado de visibilidad y coherencia de controles. | React/SVG | Media | Alto | Medio a verificar |
| Industrias / restaurante | Mapa de zonas ya interactivo; evaluar transición entre conexiones por selección sin ocultar texto. | SVG/CSS | Media | Alto | Bajo–medio |
| Industrias / otras | No conviene replicar el mismo plano en todas; proponer diagramas según operación y evidencia. | SVG | Alta | Alto | Medio |
| Plataforma / explorador | Interfaz conceptual ya interactiva; falta evidencia del producto. No animar funcionalidades como si fueran reales. | CSS/React | Media | Alto | Medio |
| Nosotros / ecosistema | Selección con Framer Motion y reducción de movimiento; evaluar redundancia visual con otros diagramas. | SVG/Framer Motion | Baja | Medio | Bajo–medio |
| Componentes `CoreSchematic`, carruseles y `Reveal` | Usan observación o preferencias; comprobar pausa real al ocultar pestaña, foco y superposición antes de reutilizar. | IntersectionObserver | Media | Medio | Bajo–medio |
| Contacto / formularios y navegación | Mantener respuesta inmediata, estado y foco; no incorporar animaciones que demoren envío o navegación. | CSS | Baja | Medio | Bajo |

## Motion Design System propuesto

Tokens locales en `design-lab/styles/motion-tokens.css`: micro 150 ms, componentes 280 ms, editorial 600 ms; curvas `cubic-bezier(.2,.8,.2,1)` y `cubic-bezier(.4,0,.2,1)`; distancia 12 px, escala inicial .98, opacidad inicial 0 y secuencia 70 ms. Son puntos de partida, no garantías de usabilidad. Las transiciones implementadas usan principalmente `transform` y color; texto esencial nunca queda condicionado a animación. En movimiento reducido las transiciones y desplazamientos se simplifican. Evitar animaciones infinitas y animar fuera de pantalla; no hay temporizadores ni ciclos permanentes en el laboratorio.

## Firma gráfica y propuestas

**DataLink Connected System** es un nombre de trabajo interno: geometría modular, líneas, capas y nodos para mostrar relaciones, no una nueva marca ni un rediseño del logotipo. La forma D en C es geometría conceptual separada, no una variante del logo. La marca original se mantiene sin cambios en la cabecera.

- **A — Engineering in Motion:** selección de capas de aplicación, inteligencia e infraestructura; la capa activa cambia en la arquitectura y el texto explica su función. Enfatiza topología y relaciones técnicas.
- **B — Cinematic Technology:** tres escenas seleccionables articulan contexto, arquitectura y experiencia con formas y paneles que cambian de estado. El usuario controla el ritmo; no hay bloqueo de scroll.
- **C — Connected Intelligence:** tres flujos conceptuales cambian nodos y explicación, conectados visualmente a una geometría D. No hay datos, resultados ni funciones reales simuladas como hechos.

Las tres son funcionales con botones nativos y `aria-pressed`, selección por teclado, texto visible y alternancia ES/EN. Se utiliza CSS y SVG; no se incorporaron dependencias. El laboratorio no implementa scroll storytelling ni comparación de video en esta subfase: las escenas se controlan de forma explícita para evitar depender del desplazamiento. No se generó grabación; las capturas de escritorio y móvil están en `screenshots/12a-{a,b,c}-{desktop,mobile}.png`.

## Referencias y límites

Se revisaron páginas públicas de [Apple](https://www.apple.com/), [Stripe](https://stripe.com/), [Linear](https://linear.app/), [Vercel Design](https://vercel.com/design), [IBM Design](https://www.ibm.com/design/), [Framer](https://www.framer.com/), [Awwwards](https://www.awwwards.com/) y [CSS Design Awards](https://www.cssdesignawards.com/): jerarquía de producto, relato, sistemas visuales y variedad de interacciones son líneas de investigación, no composiciones copiadas. La lectura accesible de [Palantir](https://www.palantir.com/) no mostró contenido suficiente para analizar su diseño. La consulta fue principalmente textual y no demuestra cómo se comportan todas las animaciones originales.

## Línea base y presupuestos

Objetivos de referencia para producción: LCP ≤2,5 s, INP ≤200 ms y CLS ≤0,1 en datos de usuarios reales; los objetivos no son resultados medidos. Para la implementación futura: priorizar CSS/SVG y transformaciones, evitar ciclos invisibles, medir JavaScript adicional y aceptar cualquier nueva dependencia solo después de justificar peso, licencia, accesibilidad y mantenimiento. No se propone instalar GSAP, Lenis, Three.js ni WebGL en 12A.

Medición Lighthouse local, perfil móvil por defecto, una ejecución por página con Chrome headless en servidores **de desarrollo** (no producción ni datos de usuarios):

| Medida | Inicio existente, `:3102/` | Motion Lab, `:3101/design-lab/motion/` |
|---|---:|---:|
| Puntuación de rendimiento | 73 | 98 |
| FCP | 1,1 s | 0,9 s |
| LCP | 8,2 s | 2,5 s |
| TBT | 110 ms | 50 ms |
| CLS | 0 | 0 |
| Speed Index | 3,5 s | 0,9 s |

Las páginas tienen contenido, recursos y responsabilidades distintos: esta tabla **no demuestra una mejora del sitio**, ni mide impacto del laboratorio aplicado a producción. Los servidores de desarrollo y una sola ejecución limitan la reproducibilidad. Lighthouse no mide INP real; TBT no es INP. Repetir en compilaciones de producción equivalentes, varias ejecuciones y datos de campo antes de decidir un presupuesto o atribuir cambios.

## Pruebas y pendientes

Se probaron los controles de las tres direcciones, una activación con teclado y la alternancia ES/EN. En el estado revisado, `scrollWidth` coincidió con el ancho en 320, 375, 768, 1024, 1440 y 1920 px; no constituye una revisión exhaustiva de todos los estados. La regla de movimiento reducido está implementada, pero falta comprobarla con emulación de preferencias y lector de pantalla. También quedan pendientes pruebas táctiles en dispositivos reales, perfilado, contraste integral, análisis de todos los estados y Lighthouse sobre producción. No se afirma conformidad WCAG ni cumplimiento de Core Web Vitals.

## Archivos de 12A

`design-lab/app/design-lab/motion/page.tsx`, `design-lab/components/motion-lab.tsx`, `design-lab/styles/motion-tokens.css`, `design-lab/styles/motion-lab.css`, capturas 12A y este documento. No se modificaron archivos de producción para esta subfase.

Validación del proyecto: `npm run lint` y `npm run typecheck` pasaron; `npm run build` con Turbopack quedó detenido durante la compilación y se interrumpió; `npm run build -- --webpack` terminó correctamente. La auditoría estática reportó 40 páginas y cero errores.
