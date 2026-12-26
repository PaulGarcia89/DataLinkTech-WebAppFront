# Captura exclusiva en HubSpot — candidata local, no publicar todavía

Base conservada: `69bf396`. Rama: `codex/hubspot-captura-exclusiva`. No push, despliegue, cuentas nuevas, cambios de permisos ni llamadas con credenciales productivas durante este trabajo.

## Modos y alcance

- **Sin flags (rollback):** continúa el comportamiento previo Formspree → función legacy HubSpot. Sus limitaciones previas siguen documentadas en `integracion-hubspot.md`. La cuenta y archivo de Formspree no se modificaron.
- **HubSpot exclusivo:** configurar juntos `NEXT_PUBLIC_LEAD_PROVIDER=hubspot` (build) y `LEAD_PROVIDER=hubspot` (función). El navegador envía solo a `/api/hubspot-lead`; nunca recurre a Formspree si falla HubSpot. No doble envío. El contrato `submissionVersion: 1` impide mostrar éxito contra la versión anterior del endpoint.
- Contacto, evaluación, cotización y CTA de demostración convergen en `ContactForm`. La descarga del checklist es libre y no captura datos. Reservas siguen siendo un enlace independiente al calendario; esta migración no afirma que haya una cita confirmada.
- El formulario conserva nombre, empresa opcional, teléfono **o** email, servicio, mensaje opcional, módulos e industria. En modo exclusivo añade aceptación del aviso para responder a la consulta, sin alta en marketing. Conserva ES/EN, WhatsApp y citas.

## Flujo y garantías comprobadas con mocks

1. Valida origen, JSON, bytes (12 KB incluso sin Content-Length), campos, servicio permitido, teléfono E.164 (US por defecto, prefijo internacional para otros países), honeypot y aceptación del aviso. Nada del formulario se escribe en logs.
2. Antes de escribir CRM, el receptor existente aplica un límite compartido: 5 intentos por IP seudonimizada en 10 minutos y 100 globales en 10 minutos. Contadores SQLite transaccionales, persistentes y compartidos por las instancias Vercel. No es un Map en memoria. El HMAC de IP se calcula solo en servidor; la IP original no sale hacia el receptor ni HubSpot.
3. Verifica pipeline `default`, etapa `appointmentscheduled` / `Nuevo prospecto`, y propiedades necesarias. Una dependencia ausente produce error, sin confirmar recepción.
4. Email normalizado usa su identidad única de HubSpot. Teléfono se normaliza y usa `dl_phone_e164`, también única; las coincidencias ambiguas se detienen para revisión. No se inventan emails.
5. Cada solicitud distinta crea un negocio asociado en la misma operación de creación. La propiedad única `dl_request_id` impide creaciones concurrentes con el mismo UUID. `dl_payload_hash` detecta reutilizar UUID con datos distintos. GET por propiedad única evita depender de la indexación eventual de Search para la idempotencia de negocios.
6. Un reintento consulta primero el negocio y confirma la asociación/contacto. Los errores de creación de negocio, pérdida de respuesta tras crearlo y fallo de aceptación de alerta se recuperan sin recrear registros. Si falta la asociación, se repara con el contacto ya confirmado por su identidad única y se vuelve a leer. Una asociación ambigua o no verificable no produce éxito ni alerta; necesita revisión.
7. El receptor acepta una alerta durable con el mismo UUID y un enlace autenticado al negocio del portal 248534843. Sin nombre, email, teléfono ni mensaje. Solo después se devuelve `{ok:true,submissionVersion:1}`. Eso acredita contacto, negocio asociado y alerta **encolada**, no entrega final de Telegram.
8. El frontend conserva UUID en sessionStorage (sin PII) hasta éxito. Mantiene datos y payload original en memoria para reintentar y bloquea su edición después del primer envío. No persiste el contenido del formulario. Cerrar/recargar puede perder lo escrito: hay que volver a introducir los mismos datos para el UUID pendiente. No hay reenvío automático después de cerrar la página.
9. Analítica solo emite los eventos existentes, sin detalles personales, con consentimiento. El canal es una categoría permitida; sin permiso se almacena `unknown`. No se guardan valores UTM arbitrarios que puedan contener PII.

## Configuración pendiente: no habilitar el corte

### HubSpot Free y propiedades

El soporte general de propiedades únicas está documentado por HubSpot, pero **no se ha verificado su disponibilidad/cuota en el portal Free 248534843 ni se han creado propiedades**. Deben existir:

| Objeto | Nombre interno propuesto | Tipo | Unicidad |
|---|---|---|---|
| Deals | `dl_request_id` | string/text | `hasUniqueValue: true` |
| Deals | `dl_payload_hash` | string/text | normal |
| Contacts | `dl_phone_e164` | string/text | `hasUniqueValue: true` |

Comprobar propiedades y permisos con una credencial de pruebas restringida, autorizada para Preview. No ampliar scopes automáticamente. La lectura de metadatos debe estar permitida; si los permisos actuales no la permiten, acordar el acceso mínimo antes de continuar. Crear las propiedades requiere aprobación de Paul y permisos de esquema; la función nunca las crea. Si Free impide estas propiedades, este diseño queda bloqueado: no contratar plan ni sustituir por un dedupe inseguro basado en `dealname`.

Antes de habilitar teléfono-only: revisar los teléfonos existentes, normalizarlos, resolver duplicados y rellenar la propiedad única de forma autorizada. No hacerlo automáticamente ni fusionar/borrar contactos. Solo después establecer `HUBSPOT_PHONE_INDEX_VERIFIED=true`. Este requisito evita crear contactos nuevos cuando el historial tiene formatos incompatibles con una búsqueda exacta. La propiedad única no elimina por sí sola duplicados históricos.

### Alertas y alojamiento

Crear contactos/negocios mediante CRM API **no es un envío de formulario nativo**. El formulario nativo GUID `9f477aae-7755-460d-abbb-1bde8c37df08` permanece independiente, sin publicar ni cambiar destinatarios/login. No se ha verificado una automatización nativa Free que cubra email y teléfono-only mediante este flujo. No se invoca Forms API para forzar avisos: introduce un segundo evento de envío, requisitos de formulario y problemas de dedupe en reintentos. Las notificaciones nativas deberán verificarse con pruebas reales autorizadas antes de reemplazar Telegram.

El fallback preparado reutiliza `services/visitor-alerts/server.mjs`, con `/lead-rate-limit` y `/verified-conversion`. Necesita **una sola instancia activa, disco persistente real y HTTPS**. Un servicio Render gratuito que duerme y pierde disco no cumple. No se ha demostrado alojamiento gratuito persistente disponible para este receptor. La migración está bloqueada hasta resolverlo sin pagar o acordar otra infraestructura verificable; no se ha contratado nada. No ejecutar SQLite en el disco efímero de Vercel.

Variables solo servidor: `HUBSPOT_ACCESS_TOKEN`, `LEAD_RELAY_URL`, `CONVERSION_WEBHOOK_SECRET`, `LEAD_RATE_HASH_SECRET`, `HUBSPOT_PHONE_INDEX_VERIFIED`, `LEAD_PROVIDER`. En receptor se mantienen sus variables de Telegram, `ALERT_DB_PATH`, `WEBHOOK_SECRET`, `CONVERSION_WEBHOOK_SECRET`, `ALERTS_ENABLED`. Usar directorio privado, permisos restrictivos, copias y recuperación de SQLite; nunca exponer el archivo por HTTP.

**Límites que siguen abiertos:**

- Telegram `sendMessage` no da una clave de idempotencia del cliente. La cola impide duplicados al aceptar/reintentar la misma solicitud, pero si Telegram entrega y se pierde su respuesta puede haber repetición al reintentar. No se garantiza exactamente una entrega final.
- Si el negocio se creó pero el receptor falló y el visitante abandona sin reintentar, queda el negocio en HubSpot, pero no una alerta encolada. Se necesita reconciliación operativa o un reconciliador durable autorizado antes de exigir recuperación totalmente automática.
- Si HubSpot rechaza antes de crear el negocio, no se muestra éxito; los datos permanecen en la página, no hay un buzón alternativo. No se afirma persistencia de una solicitud que el servidor no aceptó.
- El receptor limita intentos y evita carreras en SQLite; la función debe estar solo detrás de Vercel, que sobrescribe `x-forwarded-for`. Comprobar Cloudflare DNS/proxy en Preview: una IP de proxy compartida puede agrupar visitantes en el mismo límite. No confiar en encabezados arbitrarios.

## Verificación segura de Preview (requiere aprobación externa)

1. Paul autoriza una credencial de pruebas restringida y las propiedades/indexación que falten. No extraer el token de Production ni copiarlo a local/Preview. Introducir la credencial directamente en Vercel Preview, nunca en chat ni Git.
2. Confirmar portal 248534843 y ausencia de suscripciones de marketing. Si la credencial es para un portal de pruebas diferente, adaptar el enlace CRM del receptor a ese portal antes de ensayar.
3. Verificar receptor persistente con restart, rate-limit y una alerta sintética al administrador; sin PII. Validar los límites gratuitos de la infraestructura existente. No enviar a clientes.
4. Activar ambos flags en Preview, comprobar `/api/hubspot-lead` desde el formulario propio ES/EN; el export estático solo no ejecuta la función. Comprobar email y teléfono, un único contacto por identidad, un negocio por solicitud, asociación, motivo, origen consentido, errores y reintentos concurrentes.
5. Verificar recepción de alerta real. No considerar esta prueba como prueba de email en Zoho: este diseño no garantiza avisos nativos a `info@datalinkcorporation.com`. El correo público permanece centralizado y no se cambia la cuenta de acceso de HubSpot/Gmail.
6. Repetir sin permiso de analítica, confirmar que no hay PII en tráfico de analítica ni solicitudes Formspree. Revisar móvil, teclado y lectores de pantalla. Probar una respuesta 503, volver a enviar mismo UUID y contar registros.
7. Paul acepta los resultados, resuelve los límites abiertos y autoriza producción por separado. Retirar configuración Formspree de producción solo tras ese corte. Nunca borrar la cuenta ni el historial.

## Reversión

Antes del corte registrar deployment estable y variables (solo nombres/estado, no valores en documentación). Volver al deployment estable sin migrar ni borrar registros. Alternativamente reconstruir con ambos flags en modo legacy y las variables Formspree preservadas; no hacer fallback automático tras un envío parcialmente aceptado. Revisar negocios recibidos antes de revertir para evitar reprocesar la misma solicitud. Reversión no borra historial CRM.

## Fuentes verificadas

- [Propiedades e identificadores únicos](https://developers.hubspot.com/docs/api-reference/legacy/crm/properties/guide).
- [Crear negocios con asociaciones](https://developers.hubspot.com/docs/api-reference/legacy/crm/objects/deals/guide).
- [Notificaciones de formularios](https://knowledge.hubspot.com/forms/set-up-your-form-submission-notifications).
- [Forms API autenticada](https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-authenticated).
- [Encabezados que establece Vercel](https://vercel.com/docs/headers/request-headers).
- [Precios WAF: no se presume rate limiting gratuito](https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing).

## Auditoría de dependencias

`npm audit` reportó 17 vulnerabilidades: 2 críticas, 6 altas y 9 moderadas. Incluye Next.js y cross-spawn; no corresponde afirmar que el reporte esté limpio. El lockfile solo añade `libphonenumber-js` y no cambia las versiones ya existentes. La aplicabilidad de varios avisos depende de funciones no usadas por este export estático (servidor Next, optimizador de imágenes, Windows), pero requiere revisión/actualización controlada antes de aceptar el lanzamiento. No se ejecutó `npm audit fix --force` ni una actualización general ajena a la migración.

## Resultados locales finales

| Comprobación | Resultado |
|---|---|
| `npm run lint` | Aprobado |
| `npm run typecheck` | Aprobado |
| `npm run build -- --webpack`, modo legacy | Aprobado |
| `NEXT_PUBLIC_LEAD_PROVIDER=hubspot npm run build -- --webpack` | Aprobado |
| `python3 scripts/audit-static.py`, ambos modos | 40 páginas, 0 errores |
| `npm run test:hubspot` | 7 grupos del modo nuevo + regresión legacy aprobados; API simulada |
| `node --test tests/visitor-alerts.test.mjs` | 6 pruebas aprobadas, SQLite y HTTP local |
| `npm run test:e2e:journeys`, build legacy | Aprobado, 5 perfiles ES/EN, móvil/tablet/escritorio, proveedores interceptados |
| `npm run test:e2e:hubspot`, build exclusivo | Aprobado, mismo formulario exportado y handler real con API upstream simulada; 13 negocios distintos, 7 contactos, cero peticiones Formspree |
| Accesibilidad automatizada | Axe sin infracciones en main para los diez recorridos comerciales ES/EN |
| Export público | Sin referencias a HUBSPOT_ACCESS_TOKEN, token ficticio de tests ni Gmail público anterior; HTML de contacto ES/EN sin Formspree en modo exclusivo |
| `git diff --check` | Aprobado |
| HubSpot real, Telegram, correo Zoho | Pendiente; no se usaron secretos productivos ni se enviaron mensajes reales |
| `npm audit` | Pendiente: 17 vulnerabilidades reportadas, detalladas arriba |

Las pruebas iniciales HTTP del receptor necesitaron permiso para loopback de macOS/sandbox; se repitieron con ese permiso y pasaron. Las capturas están en `docs/redesign/captures/hubspot-form-es-mobile.png` y `hubspot-form-en-mobile.png`. No representan pruebas de recepción real ni un despliegue de Preview.
