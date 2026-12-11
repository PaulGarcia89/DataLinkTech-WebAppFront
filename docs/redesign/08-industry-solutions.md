# Fase 08A — Industrias y restaurantes

## Auditoría y alcance

El catálogo existente incluye restaurantes, almacenes, comercios y oficinas (`src/lib/industry-solutions.ts`). Existen rutas dedicadas para restaurantes y almacenes; comercios y oficinas conservan anclas en `/industrias/`. La operación de producción aparece como escenario de productividad, pero no tenía una landing industrial propia; pymes tampoco dispone de una ruta específica. No se han creado rutas nuevas para esas propuestas ni se han iniciado 08B–08D.

El repositorio relaciona restaurantes con redes/Wi-Fi, seguridad, software, automatización, marketing y soporte. La web describe áreas SaaS de contratación, personal, onboarding, capacitación, documentos, activos e inventario de restaurantes, pero su disponibilidad real no se verificó durante 07A: esta fase las presenta como áreas a consultar, no como módulos confirmados. No se afirma integración POS en tiempo real; cada integración requiere evaluación de compatibilidad y alcance. Los formularios/canales existentes son contacto, correo, teléfono, WhatsApp y agenda. El formulario no implementa recepción de parámetros de industria o zona, por lo que no se ha simulado su preselección.

## Implementación

- `IndustryShowcase` sustituye la presentación anterior de sectores en inicio y se añade a la página general sin retirar sus anclas ni contenidos. Restaurantes y almacenes usan escenas existentes; comercios y oficinas mantienen acceso mediante composición editorial de texto. No se han encontrado fotografías autorizadas específicas de comercio y oficinas, por lo que no se han presentado imágenes de otros sectores como si lo fueran.
- La landing de restaurantes conserva metadata, schema, CTA y plano anterior. Su nueva introducción usa una escena existente identificada como ilustrativa y añade un plano conceptual con siete botones: recepción, caja, comedor, cocina, almacén, administración y seguridad. Cada zona muestra contexto y rutas independientes hacia un servicio y la plataforma. Las representaciones son conceptuales y no reproducen una instalación real.
- Se incorpora una sección que distingue servicios profesionales de áreas de software a consultar. El plano anterior continúa disponible; en esta ruta su descripción POS se condiciona a compatibilidad. La frase anterior que afirmaba integración de ventas con inventario se ha sustituido por una evaluación de compatibilidad.
- Las imágenes existentes son escenarios ilustrativos; no se ha acreditado en esta revisión su autorización como fotografías de clientes. No se han usado como casos reales.

## Arquitectura y archivos

`src/components/industry/industry-showcase.tsx`, `restaurant-intro.tsx`, `restaurant-map.tsx`, `restaurant-paths.tsx`; `src/lib/restaurant-zones.ts`; `src/styles/industry-experience.module.css`; integración en las páginas fuente de inicio, industrias y restaurantes; variante de descripción POS en `src/components/visuals/venue-map.tsx`; traducciones en `src/i18n/en.json`. Los archivos generados se mantienen bajo el generador habitual.

## Pruebas y límites

Se comprobó la selección de cocina y su enlace de servicio en ambos idiomas, la existencia de los siete controles y el ancho del documento a 320px. Los controles son botones con estado `aria-pressed`, foco visible y texto que no depende de animación. Se revisó la landing en escritorio y móvil. No se ha realizado una auditoría completa WCAG 2.2 AA, pruebas con lector de pantalla o zoom, ni mediciones Lighthouse o de campo. Los recursos y módulos de software requieren validación comercial antes de publicarse.

Capturas: [antes escritorio](captures/08-before-desktop.jpg), [después escritorio](captures/08-after-desktop.jpg), [antes móvil](captures/08-before-mobile.jpg), [después móvil](captures/08-after-mobile.jpg), [plano interactivo](captures/08-map-desktop.jpg).

Pasaron lint, typecheck, compilación con webpack y auditoría estática (40 páginas, cero errores). La compilación estándar con Turbopack se intentó por separado; su resultado se indica en la entrega. Sin despliegue, commit ni cambios de backend.
