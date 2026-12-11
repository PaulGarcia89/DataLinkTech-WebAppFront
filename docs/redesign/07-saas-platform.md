# Fase 07A — Identidad comercial de la plataforma

Fecha: 11 de diciembre de 2026. Alcance: auditoría de evidencia disponible en la web corporativa, navegación secundaria, hero y vista conceptual inicial en `/plataforma/` y `/en/plataforma/`. No se han iniciado las fases 07B–07D.

## Alcance de la auditoría

No se identificó con certeza ni se recibió acceso al repositorio, documentación técnica, entorno o capturas autorizadas del SaaS. `src/lib/platform-modules.ts` declara que contiene **descripciones comerciales**, sin conexión al producto o a datos de clientes; `docs/platform-marketing-page.md` confirma que el explorador existente es conceptual. Ninguna descripción de esta web demuestra implementación, disponibilidad en producción, estado de desarrollo, seguridad o condiciones comerciales. No se accedió a cuentas, datos, credenciales ni servicios privados.

**Denominación provisional:** «Plataforma de gestión empresarial de DataLink». No hay evidencia de un nombre comercial oficial confirmado. El cliente describe un producto SaaS por suscripción; las condiciones, planes, precios y disponibilidad aún no están verificados.

## Matriz de evidencia y estado

En la columna de estado, «no verificado» significa que no hay evidencia directa del producto en los recursos disponibles; no significa que la función no exista. La columna «descrito» solo refleja el contenido de `src/lib/platform-modules.ts` o el brief, no una comprobación del SaaS.

| Área | Contenido descrito en la web o solicitado | Estado real verificable aquí | Evidencia necesaria |
|---|---|---|---|
| ATS | Vacantes, candidatos, pipeline, entrevistas y contratación; formularios y evaluaciones solicitados en el brief | No verificado | Repositorio o demo autorizada, estados y flujo |
| Personas | Información de empleo, documentos, historial; baja y ciclo de vida solicitados | No verificado | Pantallas, permisos y alcance vigente |
| Onboarding y firmas | Documentos, solicitudes de firma y pendientes; web condiciona firma a proveedor | No verificado | Integración de firma, configuración y disponibilidad |
| Aprendizaje | Cursos, asignaciones, evaluaciones, resultados y certificados | No verificado | Flujo y estado de cada función |
| Documentos | Mencionados dentro de personal/onboarding; repositorio independiente solicitado | No verificado como módulo independiente | Modelo, permisos, archivos y pantalla autorizada |
| Activos | Registro, entregas, devoluciones y mantenimiento | No verificado | Implementación, estados y permisos |
| Inventario de restaurantes | Ingredientes, recetas, consumo e importación de ventas | No verificado | Flujo, reglas y disponibilidad por cliente |
| Integración POS | La web advierte que una conexión en tiempo real requiere alcance específico | No verificado | Conectores implementados, métodos y límites |
| Productividad con IA | Cámaras, eventos y revisión humana descritos; configuración por instalación | No verificado | Captura, tratamiento de datos, validación y limitaciones |
| Empresas, sucursales, roles y módulos habilitados | Descritos comercialmente | No verificado | Modelo de permisos y comportamiento observable |
| Arquitectura multitenant, aislamiento y administración central | Solicitados en el brief | No verificado | Documentación y revisión técnica autorizada |
| Suscripciones, facturación, planes y precios | Suscripción indicada por el cliente; sin condiciones detalladas | Modelo comercial indicado; implementación no verificada | Definición comercial y funcionamiento real |
| Marca del producto, acceso y capturas | Sin nombre oficial ni enlace de acceso independiente identificado | No verificado | Nombre aprobado, URL operativa y capturas con datos ficticios |

La landing existente ya incluía ocho áreas y descripciones afirmativas antes de esta fase. Se ha añadido un aviso explícito de que las áreas y funciones requieren validación; no se han eliminado sus anclas ni el explorador previo. Antes de publicar, revisar cada afirmación existente con el responsable del producto.

## Arquitectura comercial 07A

La página conserva la ruta y el header corporativo. La navegación secundaria lleva a visión general, módulos existentes, proceso y preguntas frecuentes; su CTA usa el calendario configurado y recurre a contacto si no hay agenda válida. No se ha añadido acceso al producto, precios, planes, checkout ni páginas inexistentes.

El hero explica la propuesta de forma provisional y enlaza a consulta y módulos. La vista inicial permite cambiar entre cuatro esquemas; están identificados como conceptuales, sin datos reales y con disponibilidad por confirmar. Los nombres y filas son ejemplos visuales, no evidencia de funcionalidad. El selector no se conecta al SaaS. El catálogo y explorador anteriores se conservan; rediseño exhaustivo de módulos, configurador, industrias y demostraciones son trabajo de 07B/07C y requieren aprobación separada.

## Referencias de diseño

Se revisaron principios de las páginas públicas de [Rippling](https://www.rippling.com/) (propuesta orientada a negocio y acceso a demo), [Linear](https://linear.app/) (interfaz y acción cercanas a la propuesta), [Deel](https://www.deel.com/) (navegación por necesidades), [Personio](https://www.personio.com/) (agrupación por áreas), [monday.com](https://monday.com/) (navegación por casos de uso) y [BambooHR](https://www.bamboohr.com/) (presentación de áreas de producto). [Odoo](https://www.odoo.com/) no fue accesible mediante la lectura consultada, por lo que no se ha inferido su diseño. La revisión fue principalmente textual; no se copiaron interfaces ni afirmaciones.

## Archivos

- `src/app/(es)/plataforma/page.tsx`: intro, aviso y anclas; se conservan metadata y contenidos existentes.
- `src/components/platform-product-intro.tsx`: navegación secundaria y hero.
- `src/components/platform-hero-showcase.tsx`: selector conceptual inicial.
- `src/styles/platform-identity.module.css`, `src/styles/platform.module.css`: estilos aislados y aviso.
- `src/i18n/en.json`: traducciones nuevas; no se editan archivos generados.
- `docs/redesign/captures/07-before-desktop.jpg`, `07-before-mobile.jpg`, `07-after-desktop.jpg`, `07-after-mobile.jpg`: comparación local.

## Verificación y límites

Las acciones del selector y los enlaces de navegación se comprueban en navegador; el diseño tiene estados de foco y no depende de animación. La vista móvil se apila y conserva controles. Las pruebas de contraste exhaustivo, WCAG 2.2 AA, lector de pantalla, zoom, rendimiento y uso con personas reales quedan pendientes. No se ha modificado la integración de reserva ni se ha enviado una solicitud real. Los resultados de lint, tipos, compilación y auditoría se informan en la entrega.

Antes de desarrollar 07B, disponer de un inventario autorizado con estado por función, capturas anonimizadas y nombre comercial aprobado. La aprobación de esta fase no implica que se haya verificado el producto ni autoriza avanzar automáticamente.
