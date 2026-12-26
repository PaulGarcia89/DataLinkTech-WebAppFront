# QA de recorridos comerciales — DataLink

**Estado:** `4f9eee8` se envió a `main`. GitHub muestra el chequeo Vercel exitoso, pero el dominio aún servía la versión anterior en la verificación; hace falta confirmar el deployment en Vercel. No se contactó a prospectos.
**E2E:** `npm run test:e2e:journeys` (Puppeteer y datos ficticios). Formspree se intercepta y responde como un mock de éxito o error; no se envían formularios al proveedor. El resto de tráfico externo se bloquea.

**Resultado de esta revisión:** E2E aprobado (5 perfiles × ES/EN), `lint`, `typecheck`, build estático Webpack, auditoría estática (40 páginas), auditoría comercial (43 HTML) y 8 pruebas unitarias aprobadas; `git diff --check` limpio. La suite E2E cubre el error 503 ficticio y el reintento local.

## Matriz de resultados

| Perfil | Descubrimiento → servicio → CTA | Envío de lead de prueba | CRM / aviso real | Reserva | Estado final |
|---|---|---|---|---|---|
| Restaurante, falla POS | Página de restaurantes; el contenido indica evaluar conectividad, equipos e integración; formulario `soporte-it` | Aprobado con respuesta simulada; validación y no duplicación al repetir después del éxito | **Pendiente:** no hay sincronización del formulario con el CRM local. La notificación por correo del formulario se verificó en una prueba anterior, no en este E2E | El enlace abre Calendar, pero no se crea ni confirma una cita en esta prueba | **Parcial:** ruta y demo verificadas; operación CRM/reserva sin integración comprobada |
| Cámaras y redes | Página de seguridad y luego formulario con `seguridad-y-control` | Aprobado con mock | **Pendiente:** CRM no sincroniza. Entrega de avisos no se verifica en el mock | Disponible por enlace; confirmación real pendiente | **Parcial** |
| Soporte IT recurrente | Página de soporte IT y formulario `soporte-it`; la web no garantiza una mensualidad ni publica precios | Aprobado con mock | **Pendiente:** CRM no sincroniza; correo real no se emula como entregado | Disponible por enlace; confirmación real pendiente | **Parcial** |
| Restaurante interesado en IA | Página de automatización; la demo muestra casos ilustrativos y la página de restaurante contiene reserva de mesa y pedido semanal ficticios | Aprobado con mock; CTA de la demo preselecciona automatización | **Pendiente:** CRM no sincroniza; la demo no genera lead hasta que el visitante envía el formulario | Disponible por enlace; la demo no crea una reserva real | **Parcial:** simulación probada; servicio de IA se cotiza según alcance |
| Empresa interesada en SaaS | Página de plataforma, que identifica la presentación como conceptual; solicitud preselecciona demostración SaaS | Aprobado con mock | **Pendiente:** CRM no sincroniza; notificación del formulario real no forma parte del test | Disponible por enlace, sin confirmar | **Parcial:** captación comprobada; SaaS no debe presentarse como producto operativo hasta verificar disponibilidad |

La suite E2E repite los cinco perfiles en ES/EN, con vistas de móvil (375 px), tablet (768 px) y escritorio (1440 px). Comprueba contenido de entrada, H1, comportamiento de scroll Next 16, desbordamiento horizontal, ausencia de precios, selección del servicio, formulario, un envío simulado, WhatsApp, enlace de agenda y axe en el landmark principal. En perfil restaurante, recorre las dos demostraciones ficticias y el CTA. También simula un error del proveedor, conserva el formulario y confirma que el reintento recupera el estado de éxito. Las visitas de entrada llevan UTM de prueba para Google, Facebook, Instagram y acceso directo; no se atribuye una visita de prueba a campañas reales.

La sección de selección de necesidad usa ahora cuatro tarjetas integradas en la cuadrícula (4 columnas escritorio, 2 tablet, 1 móvil). Capturas E2E: `docs/redesign/captures/needs-section-desktop.png` y `docs/redesign/captures/needs-section-mobile.png`.

“Aprobado con mock” verifica el recorrido del navegador y el manejo de una respuesta controlada. No demuestra la disponibilidad de Formspree, entrega del correo, escritura en la cuenta CRM real, recepción de WhatsApp, disponibilidad en Calendar, ni creación o cancelación de una cita. La web exporta páginas estáticas y ahora incorpora una función serverless Vercel para HubSpot; no mantiene un CRM ni almacenamiento propio. `tools/oportunidades` sigue siendo una herramienta manual en `localStorage` y no es parte de la sincronización. La integración nueva aún no se ha desplegado ni validado con la cuenta real, por lo que el criterio completo sigue **pendiente de comprobación real**.

**Rendimiento:** la medición Lighthouse móvil local documentada en la auditoría SEO de esta rama fue 73/100 en rendimiento, 100/100 en accesibilidad, LCP 6,4 s, CLS 0 y TBT 10 ms. Esa cifra es de laboratorio y necesita repetirse sobre la preview final y en más de una ejecución; no representa usuarios de producción. Search Console no mostró datos de Core Web Vitals durante la revisión SEO anterior.

## Integraciones y seguridad

- **Contacto:** el sitio usa Formspree. En pruebas previas se observó un envío ficticio en la cuenta de DataLink y la indicación de correo entregado; eso no prueba el envío actual en producción ni sincroniza el CRM. La confirmación de navegador solo significa que la respuesta HTTP del proveedor indicó aceptación.
- **CRM:** la integración con HubSpot se implementó en `api/hubspot-lead.mjs` y se probó con API simulada; cuenta, scopes y escritura reales siguen pendientes. `tools/oportunidades` no es el CRM integrado.
- **Administrador:** el aviso por correo de Formspree fue observado previamente, pero la suite de hoy sustituye el proveedor y no envía notificaciones reales. Telegram no se trata como integración activa.
- **WhatsApp:** se valida la existencia del enlace `wa.me`; la prueba no lo abre ni envía mensajes. El seguimiento depende de una conversación manual.
- **Citas:** el enlace de Calendar está configurado. La confirmación ocurre en Google Calendar y no vuelve autenticada al sitio. Abrir el enlace no equivale a reserva confirmada.
- **Analítica:** GA4 respeta el consentimiento configurado. Las pruebas actuales no mandan solicitudes a GA ni PostHog. No se afirma que los avisos PostHog→backend→Telegram estén operativos.
- **Datos:** formularios ficticios usan `example.test`; el test intercepta solicitudes a Formspree y a `/api/hubspot-lead`. No captura credenciales, tokens ni información real. El ID persistente en `dealname` y la búsqueda previa permiten reintentos secuenciales; no garantizan exclusión entre instancias Vercel concurrentes sin un identificador único o almacenamiento compartido.
- **Accesibilidad y responsive:** E2E revisa axe dentro de `main`, existencia de H1 y desbordamiento horizontal a tres anchos. Esto no sustituye revisión manual completa de teclado, VoiceOver, contraste ni rendimiento de producción.

## Comparación con el sitio público observado

El sitio público observado durante esta auditoría aún mostraba versiones anteriores del inicio: tres historias empresariales con métricas concretas, un recurso de checklist y textos de producto previos. La rama local ya retiró los casos/testimonios no respaldados y tiene una presentación diferenciada del SaaS como conceptual, además de formularios y contenido comercial actualizados. No se editó el sitio público. Antes de publicar hay que confirmar con DataLink cualquier afirmación comercial aún presente en producción y revisar la comparación visual completa; la discrepancia no se corrige hasta aprobar y publicar la rama.

La prueba E2E local no compara por sí sola todos los metadatos y enlaces del sitio público. Para esa validación quedan las auditorías existentes: `python3 scripts/audit-static.py` y `python3 scripts/audit-commercial.py`.

## Bloqueos y acciones necesarias antes de la publicación

1. Definir un CRM remoto o un proceso controlado que registre cada solicitud de Formspree; probar acceso, retención, exportación, deduplicación y reconciliación. No usar `localStorage` como CRM compartido.
2. Decidir el canal de aviso administrativo autorizado y verificarlo en un entorno de prueba. Si se usa el correo de Formspree, confirmar configuración y entrega; para Telegram falta backend persistente y operativo.
3. Confirmar operación real de Calendar: horario, zona horaria, conflictos con eventos, cancelación, reprogramación y qué prueba de confirmación se guardará en el CRM. No presentar una cita como confirmada por abrir el enlace.
4. Confirmar qué módulos SaaS están disponibles para clientes y cuáles son conceptuales o están en desarrollo.
5. Revisar los cinco escenarios con una persona del negocio en preview; confirmar que la clasificación POS y soporte recurrente representa cómo se cotiza el trabajo.
6. Configurar en preview las variables públicas del proveedor, auditar dominios permitidos, spam, privacidad y límites. No añadir secretos al bundle ni al repositorio.

## Plan de publicación y reversión

1. Guardar el deployment actual de Vercel como referencia y mantener esta rama local. Ningún push o despliegue se ha realizado.
2. Tras aprobación explícita, publicar una preview desde la rama y probarla con datos sintéticos, revisando el formulario real solo si se autoriza ese envío.
3. Comparar preview con producción en ES/EN, móvil, tablet y escritorio; revisar enlaces, formulario, aviso, analítica consentida, calendario y auditorías estáticas. No aceptar un formulario como “CRM integrado” mientras falte la sincronización.
4. Solicitar aprobación de publicación de producción. Sin esa aprobación, mantener únicamente la rama y la preview.
5. Si aparece un fallo, detener la promoción y restaurar en Vercel el deployment previo guardado. Si el cambio ya está en Git, revertir el commit de publicación en una rama y volver a desplegar solo tras revisar el rollback. Verificar formulario, páginas y recursos luego de la reversión.

No se contratan servicios de pago. El plan anterior mantiene la infraestructura actual; cualquier cambio de proveedor o ampliación de CRM requiere comparar primero las opciones gratuitas y sus límites.
