# Fase 09A — Portafolio y evidencia

## Alcance y decisión

Se presenta una propuesta en el Design Lab (`/design-lab/portfolio/` del servidor aislado). No se ha creado una ruta pública ni modificado la portada. Los gráficos de la propuesta son ilustraciones conceptuales, no imágenes de proyectos, interfaces reales ni pruebas de resultados. El portafolio aún no cuenta con proyectos cuya verificación y autorización de publicación estén documentadas en el repositorio.

## Inventario y matriz de verificación

| Recurso | Estado | Tratamiento |
|---|---|---|
| Casos existentes en `src/components/case-studies.tsx` (CasaViva, Logistika Miami y Crece Consulting) | Pendientes de verificación y autorización | Hay nombres, relatos y métricas en el sitio existente, pero no se encontró documentación que respalde su publicación. No incorporarlos como evidencia nueva. Revisar antes de desplegar. |
| Testimonios y métricas en `src/lib/content.ts` y `src/components/testimonials.tsx` | Pendientes de verificación y autorización | Aparecen en páginas existentes; solicitar fuente y permiso individual antes de su publicación. La ausencia de documentación no demuestra que sean falsos. |
| Fotografías mencionadas en `docs/trabajos-pendientes.md` (IMG_4860, IMG_4723, IMG_4496, IMG_5390, IMG_6852) | No disponibles en el repositorio; autorización web pendiente | La nota especifica que una autorización previa correspondía a Google Business Profile y pide no publicar fichas ni fotos sin autorización web. |
| Imágenes de restaurantes, almacenes y productividad en `public/images/` | Conceptuales o ilustrativas | No atribuirlas a instalaciones ejecutadas; `docs/editorial-design-delivery.md` y `docs/assets/PRODUCTIVIDAD.md` documentan su carácter ilustrativo. |
| Capturas verificadas del SaaS propio | No disponibles | No presentar interfaces conceptuales como capturas del producto. |
| Vídeos de proyectos, logos de clientes, certificaciones y credenciales autorizadas | No se localizaron pruebas suficientes | No incluirlos hasta contar con archivos y documentación. |
| Identidad corporativa del repositorio | Disponible para la marca del sitio | El logo identifica a DataLink; no constituye evidencia de proyectos ni de relaciones comerciales. |

**Matriz de proyectos publicables: ninguno.** No hay categorías con proyectos acreditados para publicar o filtrar. La propuesta muestra ejemplos de composición de software e infraestructura explícitamente conceptuales; no representan trabajos existentes. El código y dependencias del sitio demuestran la implementación de este sitio, pero no acreditan una alianza, certificación ni experiencia en un proyecto de cliente.

El contenido preexistente con afirmaciones pendientes sigue visible en las páginas actuales: esta subfase no altera composiciones aprobadas ni implica un despliegue. Su revisión es necesaria antes de publicar cambios.

## Arquitectura propuesta

`design-lab/lib/portfolio.ts` define registros tipados con texto ES/EN, categoría, industria, tipo de proyecto, estado, tecnologías, activos, evidencias, servicios, resultados, permisos y SEO. `publishableProjects` excluye borradores y requiere verificación y autorización del proyecto y de todos sus activos. El conjunto actual está vacío. El modelo es una base editorial, no un CMS: la verificación de evidencias, resultados y permisos debe realizarse manualmente antes de marcar cada registro como autorizado.

La futura navegación podría usar `/proyectos/` y `/en/proyectos/`, y rutas de detalle con identificadores estables. No se han creado: requieren aprobación explícita, material verificado y diseño de SEO, i18n y sitemap en la fase correspondiente. Un registro pendiente no debe entrar en páginas, metadatos ni sitemap. No se crean páginas de casos en 09A.

La propuesta de portada utiliza un proyecto principal con imagen amplia, contexto, solución y vínculo al servicio; alterna después con una composición de infraestructura. El bloque final expresa el criterio de evidencia. `ProjectShowcase` demuestra el estado vacío dentro del laboratorio; el sitio público no debe mostrar una galería vacía. El contacto y los enlaces de servicio del laboratorio apuntan al servidor local de previsualización, no se han añadido enlaces públicos. La vista dispone de alternancia ES/EN.

## Material necesario del propietario

Para cada proyecto: nombre y clasificación (cliente, desarrollo propio, prototipo o prueba de concepto); descripción comprobable del problema y alcance; fecha e industria; servicios y tecnologías realmente utilizadas; pruebas de los resultados, si se desea incluirlos; fotografías o capturas originales de buena resolución con descripción y fecha; y autorización web por escrito para cada imagen, nombre, logo, testimonio y dato de ubicación. Para instalaciones, aportar fotos comparables de antes y después, con permisos y sin IP, credenciales, números de serie o configuraciones sensibles. Para el producto propio, aportar capturas reales y confirmar funciones y estado. Facilitar también las fuentes y permisos de los casos y testimonios ya existentes o indicar su retirada.

## Fases posteriores

El comparador real, la galería ampliable y los casos individuales corresponden a 09B y necesitan imágenes comparables autorizadas; no se simulan fotografías de instalaciones en esta fase. Tecnologías, metodología, credenciales y testimonios corresponden a 09C y requieren su propia revisión. No se ha añadido un backend ni un CMS.

## Validación

Capturas: `screenshots/09a-desktop.png` (1440 × 900) y `screenshots/09a-mobile.png` (375 × 812). Se comprobó la alternancia ES/EN en el navegador. `npm run lint` y `npm run typecheck` finalizaron correctamente. `npm run build` con Turbopack no avanzó desde la creación de la compilación optimizada y se interrumpió; `npm run build -- --webpack` terminó correctamente. La auditoría estática reportó 40 páginas y cero errores. No se efectuó una auditoría automatizada integral WCAG ni de rendimiento, ni una comparación fotográfica antes/después: no hay material autorizado. La vista es una propuesta aislada, no una validación de contenidos reales ni una aprobación de publicación.
