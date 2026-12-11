# Fase 05 — Presentación de servicios

## Resultado

La portada sustituye `EditorialOverview` por `ServicesShowcase`, conservando el ancla `#servicios`, el hero, el header, las rutas y el resto de secciones. Presenta ocho servicios con texto breve, beneficio y enlace a su página existente. Software, automatización y redes reciben bloques editoriales más amplios; seguridad, web, soporte, marketing y productividad utilizan composiciones complementarias, con productividad en un plano oscuro de ancho completo.

## Visuales e interacciones

- Software: interfaz conceptual con controles para web, móvil y panel. La transición de tamaño explica adaptación; no representa un producto real.
- IA: flujo conceptual de entrada, procesamiento, IA, revisión y acción; cada etapa tiene un botón y contexto. Las decisiones importantes requieren revisión humana.
- Redes: esquema de internet, firewall, switch, servidores, Wi-Fi y equipos.
- Seguridad: cámaras, campo de observación y acceso.
- Web: representación de pantallas de escritorio, tablet y móvil.
- Soporte: equipos, diagnóstico y asistencia.
- Marketing: campañas, contacto y seguimiento.
- Productividad: cámaras, detección conceptual, eventos y revisión, sin resultados de clientes.

Las visualizaciones son ejemplos, no capturas de productos ni garantías de capacidades. La sección indica que el alcance se define por proyecto. No se añadieron cifras, clientes ni testimonios. La información esencial y los enlaces están disponibles sin interactuar. Los controles son botones nativos con `aria-pressed`; la selección actualiza texto anunciado y hay estilos de foco y reducción de movimiento. La animación de selección es breve; no hay carrusel automático.

## Arquitectura

- `src/components/home/showcase/content.ts`: contenido y destinos de las ocho ofertas.
- `services-showcase.tsx`: composición y enlaces; `software-demo.tsx`: estado de las vistas; `visuals.tsx`: diagramas y etapas de automatización.
- `src/styles/services-showcase.module.css`: estilos aislados, cobalto de acción y superficies Graphite & Cobalt. No se añadieron dependencias.
- `src/app/(es)/page.tsx`: integración de la sección; `src/i18n/en.json`: traducciones. Las rutas y componentes ingleses se generan automáticamente.

## Comparación

Antes, la sección constaba de una introducción y seis celdas uniformes con iconos. Ahora combina tres presentaciones principales de ancho completo, un índice editorial y cinco presentaciones con gráficos propios; se agregaron accesos a diseño web y productividad. La nueva composición es más larga para ofrecer explicaciones individuales, especialmente en móvil; los nombres y enlaces permanecen visibles sin interacción.

Capturas tomadas con el mismo tamaño: [antes escritorio](captures/05-before-desktop.jpg), [después escritorio](captures/05-after-desktop.jpg), [antes móvil](captures/05-before-mobile.jpg), [después móvil](captures/05-after-mobile.jpg). Las capturas corresponden al inicio de la sección, no a toda su extensión.

## Validación y límites

Se probaron las vistas web/móvil del ejemplo, la etapa de revisión del flujo y los ocho destinos de servicio en inglés. El contenido inglés de la sección se revisó en navegador. A 320px, el ancho de la sección coincidió con el viewport. Hay controles nativos y tratamiento de movimiento reducido, pero no se ha realizado una auditoría completa de contraste, lectores de pantalla, zoom, rendimiento o pruebas de usuarios. La valoración de claridad y calidad visual sigue sujeta a aprobación.

Lint y typecheck pasaron. `npm run build` quedó detenido durante la compilación con Turbopack y se interrumpió; `npm run build -- --webpack` terminó correctamente y la auditoría estática pasó con 40 páginas y cero errores. La configuración de despliegue e integraciones no se modificó; no hubo despliegue ni commit.
