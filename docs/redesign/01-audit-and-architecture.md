# Fase 01 — Auditoría y arquitectura comercial

Fecha: 11 de diciembre de 2026. Alcance: análisis del repositorio y del HTML exportado existente; propuesta, sin cambios de producción. El informe histórico `docs/redesign-audit-and-architecture.md` describe otra versión y no debe tomarse como inventario actual.

## 1. Diagnóstico ejecutivo

La base estática bilingüe, el catálogo y la infraestructura SEO son aprovechables. La portada presenta operaciones conectadas y enlaza a la plataforma, pero no separa con suficiente claridad la contratación de servicios del producto SaaS. Además, «plataforma» se usa tanto para describir un ecosistema de servicios como para el producto de gestión: conviene diferenciar ambos conceptos. La promesa de comprensión en cinco segundos debe validarse con usuarios, no darse por lograda a partir del código.

Prioridad comercial: verificar afirmaciones ya publicadas. `src/components/case-studies.tsx` muestra nombres, implementaciones, resultados y cifras; `src/lib/content.ts` contiene testimonios, precios, plazos y ROI, algunos expuestos en páginas y componentes. No se encontró evidencia documental de autenticidad o autorización en esta revisión. Esto **no demuestra que sean inventados**: requiere confirmación y respaldo antes de reutilizarlos. Hay enlaces que dicen «ver caso completo» pero apuntan a una página de servicio; revisar la expectativa que generan.

## 2. Alcance, método y límites

Revisión estática de rutas, contenido, componentes, estilos, configuración, scripts, recursos y documentación, más lectura de referencias públicas. `out/` ya existía: `python3 scripts/audit-static.py` informó 40 páginas y cero errores sobre esa exportación; no se ha reconstruido ni probado que coincida con el código actual. No se ejecutaron Lighthouse, pruebas de navegador, lector de pantalla, mediciones reales de rendimiento ni comprobaciones de producción, cuentas externas o integraciones. Responsive, accesibilidad y rendimiento se describen como evidencia de código y riesgos a comprobar, no como certificaciones. No se accedió a valores de entorno ni credenciales.

## 3. Inventario técnico

- Next.js 16, App Router, React 19 y TypeScript; exportación estática, barras finales e imágenes sin optimización de servidor (`next.config.ts`). No hay rutas API propias. Vercel/Cloudflare constan en README; no se verificó su configuración remota.
- Dependencias principales: Tailwind/PostCSS, Lucide, Framer Motion, React Hook Form, Zod y resolvers. ESLint, TypeScript, Prettier y Lighthouse son herramientas de desarrollo. Una dependencia declarada no implica que todas las pantallas la utilicen.
- `src/app/(es)` contiene páginas y plantilla dinámica; `src/components` agrupa interfaz; `src/lib` contiene datos, SEO, módulos y guías; `src/styles` tokens, CSS editorial y módulos; `public` imágenes, marca y PDFs; `scripts` generación y auditorías; `docs` decisiones anteriores; `tools/oportunidades` es una herramienta separada.
- Internacionalización: contenido español fuente, diccionario `src/i18n/en.json`, generador `scripts/i18n/generate.mjs`, salida `src/generated/en` y `src/app/en`. El selector conserva la ruta; las rutas inglesas conservan el slug español. No editar la salida generada.
- `src/app/(es)/layout.tsx` y su equivalente generado estructuran idioma, navegación, consentimiento y datos compartidos; fuentes Poppins y Montserrat locales. `globals.css` tiene 3250 líneas y `editorial.css` 2352: revisar responsabilidades y cascada antes de ampliarlos.

### Páginas existentes

La exportación existente contiene 20 rutas indexables por idioma (40 en total), más páginas de error; en inglés se añade `/en` a cada ruta española:

| Grupo | Rutas españolas |
|---|---|
| Principal | `/`, `/soluciones/`, `/plataforma/`, `/nosotros/`, `/contacto/` |
| Seis servicios dinámicos | `/ia-y-automatizacion/`, `/marketing-digital/`, `/software-a-medida/`, `/redes-e-infraestructura/`, `/seguridad-y-control/`, `/soporte-it/` |
| Oferta adicional | `/diseno-web/`, `/medicion-de-productividad/` |
| Industrias | `/industrias/`, `/industrias/restaurantes/`, `/industrias/warehouse/` |
| Recursos | `/guias/`, `/guias/productividad-camaras-existentes/`, `/guias/wifi-restaurantes/`, `/guias/vision-artificial-almacenes/` |

`src/app/(es)/[slug]/page.tsx` genera las seis páginas desde `services`; páginas explícitas complementan el catálogo. No hay rutas dedicadas de casos, privacidad o términos en el inventario revisado. El README todavía enumera 12 páginas. Las instrucciones del proyecto mencionan 38, pero `scripts/audit-static.py` exige 40; `scripts/audit-seo.py` aún exige 38. Reconciliar estas fuentes en una fase posterior, sin cambiar los conteos de auditoría a ciegas.

### Componentes reutilizables

| Función | Inventario representativo | Decisión |
|---|---|---|
| Estructura | `Header`, `Footer`, `BrandLogo`, `LanguageSwitch`, `CTA`, `SectionHead` | Conservar y refactorizar según nueva navegación |
| Inicio | `Hero`, `EditorialOverview`, `IndustrySolutionsHome`, `CommercialPreview`, `CaseStudies`, `LeadMagnet`, `MethodSection` | Rediseñar jerarquía; verificar casos |
| Producto | `PlatformExplorer`, `CommercialDemo`, `CommercialPreview`; datos en `platform-modules.ts` | Conservar conceptos, rediseñar narrativa y demostraciones |
| Servicios e industrias | `ServiceScope`, `ServiceFAQ`, `IndustrySolutions`, `GuideArticle`, plantilla `[slug]` | Reutilizar contenido; variar composición por necesidad |
| Interacción y visuales | `Reveal`, `CoreSchematic`, `VenueMap`, `ServiceIllustration`, carruseles y demostraciones | Conservar donde expliquen algo; medir coste y accesibilidad |
| Conversión | `ContactForm`, `BookingLink`, `Consultation`, `Toast`, `ContactEvents` | Conservar comportamiento e integraciones; revisar experiencia |
| SEO y medición | `StructuredData`, `AnalyticsConsent`, `src/lib/seo.ts` | Conservar y comprobar en cada ruta e idioma |

### Marca y recursos

Logo horizontal e isotipo PNG, favicon y SVG de marca; imagen Open Graph; ilustraciones SVG y WebP, fotos de restaurante, almacén y productividad, y dos PDFs de checklist en `public`. Las imágenes WebP de productividad pesan aproximadamente 244–248 KB cada una; el logo PNG alrededor de 352 KB. Identidad, planos y tokens son punto de partida, sujetos a revisión visual y de derechos de uso de imágenes. No se han inspeccionado licencias de cada recurso.

## 4. Oferta actual y evidencia comercial

| Servicio solicitado | Respaldo en repositorio | Tratamiento propuesto |
|---|---|---|
| Desarrollo de software | `software-a-medida` y `diseno-web` | Página principal de software; diseño web conservar como oferta enlazada |
| IA y automatización | Servicio dedicado y medición de productividad | Página de servicio; productividad vinculada también al producto cuando corresponda |
| Infraestructura tecnológica | `redes-e-infraestructura` | Presentar junto a redes; separar solo si hay alcance distinto confirmado |
| Redes y conectividad | Servicio dedicado, industrias y guía Wi-Fi | Conservar URL y explicación específica |
| Seguridad electrónica y acceso | `seguridad-y-control` | Conservar URL y validar alcance exacto |
| POS | Referencias en contenido, escenarios y plantilla de local; no hay página de servicio independiente identificada | Presentar como capacidad relacionada; una página propia depende de confirmar oferta y alcance |
| Soporte y mantenimiento IT | `soporte-it` | Conservar página |
| Consultoría tecnológica | Proceso de diagnóstico, contacto y propuesta consultiva | Presentar como enfoque; página independiente solo si se confirma su contratación como servicio |

Marketing digital está publicado como servicio y no figura en la lista nueva: conservar URL y contenido mientras se decide su posición comercial. No retirar ofertas existentes por omisión del brief.

### SaaS existente y límites de verificación

`/plataforma/` ya presenta una landing comercial y `src/lib/platform-modules.ts` describe reclutamiento, personal, incorporación y firmas, capacitación, productividad con IA, inventario de restaurantes, activos y empresas/sucursales. Gestión documental aparece dentro de personal e incorporación, sin evidencia en este repositorio de un producto documental independiente. El propio archivo declara que son descripciones comerciales sin conexión SaaS ni datos de clientes. El código del sitio **no verifica** disponibilidad, madurez, funcionamiento, integraciones o resultados del producto real. Confirmar con responsable del producto cada función antes de prometerla. En particular, las firmas requieren validar proveedor, productividad requiere configuración y revisión humana, y POS en tiempo real requiere alcance específico, según las notas actuales.

## 5. Contacto, integraciones, SEO y medición

- `ContactForm` valida en cliente y abre `mailto:`; requiere que el visitante envíe desde su aplicación. El aviso reconoce que el sitio no ha enviado el mensaje. No hay entrega ni almacenamiento garantizados por el sitio. Existen correo, teléfono y WhatsApp.
- `BookingLink` y `Consultation` usan una URL pública configurable de reservas, con Google Calendar como opción por defecto y alternativa de WhatsApp según disponibilidad. `integrations.ts` también define un endpoint Formspree, pero no se encontró uso de `formEndpoint` en los archivos fuente revisados: configuración posiblemente obsoleta, no prueba de envíos activos. No verificar endpoints mediante envíos reales.
- Google Analytics se carga tras consentimiento; existen preferencias y eventos de contacto condicionados (`analytics-consent.tsx`, `src/i18n/analytics.ts`, `contact-events.ts`). No se encontró implementación Meta Pixel en el código fuente revisado; esto no descarta inyección externa desde hosting o gestores no inspeccionados. No modificar consentimiento ni trackers en esta fase.
- `seo.ts`, layouts y páginas incluyen metadatos, canonical, alternates, Open Graph/Twitter y JSON-LD; existen sitemap y robots. La auditoría estática comprueba encabezado H1, descripción, schema, enlaces locales y alternates, pero no calidad editorial, acceso real, rendimiento ni todos los destinos externos. Mantener equivalencia bilingüe y evitar cambios de URL sin estrategia de migración.

## 6. Hallazgos visuales, accesibilidad y rendimiento

**Comercial/visual:** el hero habla de «operaciones conectadas» y presenta reserva y plataforma; el texto explica algunas capacidades, pero la distinción entre servicio y SaaS y el tipo de producto puede ser más explícita. La portada combina imágenes, vista de plataforma, industrias, demostración, casos y recurso; conviene priorizar dos recorridos y evitar que un patrón visual único iguale servicios heterogéneos. Esto es evaluación del contenido y composición del código, no un test de percepción cronometrado.

**Accesibilidad:** hay salto al contenido, etiquetas, foco visible, navegación móvil con `aria-expanded`, cierre Escape y retorno de foco, avisos de error en formulario, controles de carrusel y tratamiento de movimiento reducido. En `header.tsx`, el efecto de menú cerrado también intenta devolver el foco al botón al montar; comprobar si roba foco al cargar y al navegar. Validar navegación por teclado, orden y visibilidad de foco, anuncios de carrusel, contraste, zoom, texto alternativo y formularios con tecnologías de asistencia; no hay mediciones suficientes para declarar conformidad.

**Responsive:** existen media queries hasta 420 px y estilos específicos del producto, además de imágenes con `sizes`. Comprobar en 320/375/768/1024/1440 px, zoom y orientación, especialmente menú, títulos, carruseles, formularios e imágenes. La existencia de breakpoints no demuestra ausencia de desbordamiento.

**Rendimiento:** la exportación desactiva la optimización automática de imágenes; dos imágenes del hero usan prioridad y existen varios componentes cliente y animaciones. Evaluar coste real de carga, LCP, CLS, INP, JS y medios antes de optimizar; no se ha medido una línea base vigente. Preservar HTML útil y movimiento reducido.

## 7. Clasificación de decisiones

| Clasificación | Elementos | Decisión de fase posterior |
|---|---|---|
| Conservar | Stack estático, URLs y ambos idiomas; identidad base, tokens de planos, SEO, contacto, preferencias de analítica, rutas y guías | Mantener continuidad y validar |
| Rediseñar | Home, navegación, presentación de servicios, landing SaaS y CTA | Separar recorridos y jerarquía; adaptar sin copiar referencias |
| Refactorizar | CSS extenso, plantillas repetidas, modelos dispersos, documentación y auditorías desactualizadas | Modularizar gradualmente y reconciliar inventarios |
| Sustituir | Afirmaciones o elementos solo si su dueño determina que no son verificables; recursos gráficos si su calidad o licencia no resulta adecuada | Usar evidencia autorizada o explicaciones sin prueba social inventada |
| Eliminar, candidato | Código/configuración sin uso como `formEndpoint`, tras verificar generación y dependencias; duplicación de estilos | Ninguna eliminación ahora; confirmar antes mediante búsqueda y pruebas |

## 8. Arquitectura de información y rutas propuestas

Navegación principal propuesta: **Inicio · Servicios · Productos · Industrias · Proyectos · Nosotros · Contacto**, selector ES/EN y CTA de contacto/reserva. En móvil, agrupar secundarios de forma accesible. «Productos» distingue el SaaS de servicios; «Soluciones» puede seguir siendo nombre de categoría o ruta de entrada, según decisión comercial.

| Destino propuesto | Situación y transición |
|---|---|
| `/` | Existente; entrada con dos recorridos |
| `/servicios/` | Propuesta; evaluar mantener `/soluciones/` como URL canónica o migrar con redirección permanente y pruebas de hosting |
| Páginas de servicio | Conservar seis URLs actuales, `/diseno-web/` y `/medicion-de-productividad/`; no exigir anidamiento `/servicios/...` |
| `/productos/` | Propuesta de catálogo; publicar cuando haya contenido útil |
| `/plataforma/` | Landing SaaS existente; mantener URL y explicar relación con catálogo de productos |
| `/industrias/`, `/industrias/restaurantes/`, `/industrias/warehouse/` | Existentes; añadir industrias solo con contenido aprobado |
| `/proyectos/` y `/proyectos/[caso]/` | Propuesta condicionada a casos y autorizaciones verificadas; hasta entonces no inventar ni prometer casos |
| `/nosotros/`, `/contacto/`, `/guias/` y guías existentes | Conservar |
| `/privacidad/`, `/terminos/` | Propuestas; contenido y aplicación legal sujetos a revisión profesional y a prácticas reales |
| `/en/…` | Equivalentes de todas las rutas publicadas, usando la convención actual |

Conservar URLs actuales es la opción de menor riesgo. Si se cambia una ruta, definir correspondencia explícita ES/EN, redirecciones permanentes soportadas por el hosting estático, enlaces internos, sitemap, canonical, hreflang, schema, medición y pruebas antes de publicar. La exportación estática por sí sola no implementa redirecciones de servidor; no modificar configuración en esta fase.

### Bilingüismo

Mantener español e inglés: ya existen traducciones, alternates y selector y la actividad declarada está en Florida. Confirmar idiomas atendidos, audiencia y capacidad editorial con negocio. Todo nuevo contenido deberá tener traducción revisada y ruta equivalente; no modificar generador ni introducir slugs ingleses sin diseño y migración específicos.

## 9. Jerarquía propuesta para inicio

1. Hero: qué hace DataLink, para quién y resultado; CTA principal «Hablar de un proyecto» y secundario «Explorar el software», con destinos reales.
2. Dos puertas claramente diferenciadas: servicios tecnológicos y producto de gestión; descripción breve y enlace propio.
3. Servicios prioritarios agrupados por problema, con acceso al catálogo completo y a las páginas existentes.
4. Presentación del SaaS mediante interfaz autorizada o esquema rotulado como conceptual; módulos confirmados y CTA a la landing.
5. Industrias y escenarios pertinentes con enlaces existentes.
6. Proyectos verificables y autorizados, únicamente si hay evidencia; en su ausencia usar explicación del método sin atribuir resultados.
7. Método de trabajo y cierre con contacto, reserva y alternativas.

Prueba propuesta: entrevistas breves con usuarios representativos; después de cinco segundos pedir que expliquen empresa, servicios, producto y siguiente paso. Definir muestra y umbral con negocio; no presentarlo como medición ya realizada.

## 10. Arquitectura SaaS

Mantener `/plataforma/` como destino independiente, enlazado desde `/productos/` cuando este exista. Subnavegación comercial accesible: visión general, módulos, funcionamiento, demostración y contacto; anclas o rutas adicionales según contenido validado. Orden: propuesta de valor y audiencia; visual de producto identificada como real o conceptual; problemas y beneficios cualitativos verificables; módulos; recorrido de uso; alcance/requisitos y preguntas frecuentes; solicitud de demostración; CTA final.

Agrupar módulos propuestos: personas (ATS, empleados, onboarding), formación, documentos, inventarios/activos y productividad con IA. Cada ficha requiere propietario, estado real, alcance, evidencia, limitaciones, integración y material autorizado. No presuponer que documentos sea módulo separado, que inventario sea universal, que una función esté disponible para todos, o que exista demo interactiva funcional. El CTA de demostración debe dirigir a un canal ya operativo o estar expresamente condicionado a su preparación.

## 11. Referencias y dirección creativa

- [Apple](https://www.apple.com/): un mensaje y acción claros por producto; jerarquía de producto y lenguaje breve.
- [Stripe](https://stripe.com/): separar productos y soluciones, explicar su relación y ofrecer entrada comercial específica.
- [Linear](https://linear.app/): propuesta directa y demostración del flujo del producto cerca del mensaje.
- [Vercel](https://vercel.com/): agrupar capacidades complejas por producto, herramientas y recursos.
- [Framer](https://www.framer.com/): mostrar el producto en uso y organizar capacidades por tareas.
- [Palantir](https://www.palantir.com/): referencia solicitada; la versión textual accesible durante esta revisión no permitió inspeccionar su composición, por lo que queda pendiente de revisión visual.

Son principios observados en sus páginas públicas, no plantillas a copiar. Mantener identidad DataLink, planos y tipografía local como base; valorar ritmo editorial, contraste y demostraciones explicativas. La consulta de la guía UI/UX sugirió una estructura hero/beneficios/CTA y revisión de foco, contraste y movimiento; sus propuestas automáticas de vidrio, colores y fuentes no se adoptan como decisión de marca. No se ha hecho análisis visual interactivo de las referencias.

## 12. Estrategia de componentes

Mantener layouts de servidor y aislar interactividad cliente donde sea necesaria. Separar contenido tipado de presentación para servicios, productos, módulos, industrias y casos; registrar estado de verificación de afirmaciones en el flujo editorial, sin mostrar datos no aprobados. Reutilizar primitivas de navegación, botones, secciones, medios, formularios y SEO; permitir composiciones diferentes por servicio o industria en lugar de imponer una cuadrícula uniforme. Mantener variables heredadas de planos, CSS modular cuando aporte aislamiento, fuentes locales y animación reducida. Cada componente nuevo debe admitir teclado, estados visibles, traducción y contenido sin JavaScript cuando corresponda.

## 13. Riesgos y dependencias entre fases

| Prioridad | Riesgo | Dependencia o mitigación propuesta |
|---|---|---|
| Crítica | Precios, testimonios, métricas, nombres, plazos y casos publicados sin respaldo comprobado en la revisión | Responsable comercial verifica fuentes, autorización, vigencia y alcance antes de reutilizar; decisión separada sobre contenido ya publicado |
| Alta | Funcionalidad y disponibilidad SaaS no verificadas por el sitio | Inventario firmado por producto; material auténtico y límites aprobados antes de diseñar promesas o demos |
| Alta | Pérdida SEO por rutas/idiomas y conteos rígidos | Inventario y mapa de equivalencias, redirecciones compatibles con hosting, auditorías actualizadas y pruebas bilingües |
| Alta | Contacto mailto no garantiza envío; agenda y analítica dependen de terceros | Validación de recorridos reales y consentimiento sin modificar integraciones durante diseño |
| Alta | Posibles problemas de accesibilidad o legibilidad móvil sin pruebas | Revisiones con teclado, lector, contraste, zoom y dispositivos antes de aceptar interfaz |
| Media | Imágenes prioritarias, CSS y JS afectan rendimiento | Línea base medible y presupuesto acordado; comparar con nueva versión |
| Media | Datos personales, cookies y términos sin páginas legales identificadas | Revisar con responsables legales y las prácticas reales antes de publicar páginas legales |
| Media | Documentación histórica, conteos 38/40 y configuración sin uso | Reconciliar con código y cobertura real antes de retirar o cambiar controles |

Secuencia propuesta: 1) aprobar auditoría y decisiones comerciales; 2) validar contenido, audiencia, evidencia, módulos, casos y alcance legal; 3) definir arquitectura y experiencia con prototipos accesibles y mapa de migración; 4) implementar por etapas preservando rutas, idiomas y conversión; 5) verificar y aprobar publicación. La fase 02 no comienza automáticamente.

## 14. Criterios de aceptación para la siguiente fase

- Arquitectura y prioridades aprobadas, con distinción explícita entre servicios y SaaS y decisión para marketing, POS y consultoría.
- Inventario de módulos, casos, afirmaciones y materiales con estado de validación y responsables; ninguna nueva afirmación no respaldada.
- Mapa ES/EN con URLs existentes preservadas o plan de migración completo; revisión de impacto SEO y redirecciones antes de cambios.
- Flujos de inicio, navegación, servicio, producto y contacto definidos; jerarquía y CTA probables con destinos existentes; prototipos de escritorio y móvil listos para revisión.
- Requisitos verificables de teclado, foco, contraste, zoom, movimiento reducido y formularios; medición de accesibilidad y rendimiento planificada con línea base real.
- Integraciones, consentimiento y comportamiento de contacto documentados; ninguna alteración sin alcance aprobado.
- Antes de cualquier entrega de código: ejecutar en orden `npm run lint`, `npm run typecheck`, `npm run build`, `python3 scripts/audit-static.py`; resolver discrepancia de auditoría SEO como trabajo explícito, sin debilitar controles. Verificar rutas e idiomas nuevos y ausencia de regresiones.
