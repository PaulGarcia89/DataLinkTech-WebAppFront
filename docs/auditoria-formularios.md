# Auditoría y optimización de formularios

## Alcance

Revisión del sitio estático bilingüe ES/EN en `codex/correo-corporativo-zoho`. El formulario compartido vive en `src/components/contact-form.tsx`; los CTA de contacto, evaluación, cotización y demostración llegan allí con el servicio preseleccionado. Las citas usan el calendario externo configurado y continúan como flujo independiente. La descarga de guías no recoge datos.

## Cambios implementados

- Se quitó el campo redundante «Tipo de solicitud». El formulario comparte nombre, correo o teléfono, empresa opcional, servicio y mensaje opcional.
- Se conserva la preselección del servicio desde los CTA. Se aplica validación de nombre, método de contacto, servicio y longitud de texto en el navegador.
- Se conservan el honeypot `_gotcha`, el bloqueo de doble envío simultáneo en el cliente, el timeout y la retención de datos en caso de error.
- Cada envío incluye `source_page` (solo ruta, sin query string) y `acquisition_channel` limitado a `google`, `facebook`, `instagram`, `direct` u `other`. Formspree guarda la fecha de recepción de su propia solicitud.
- Se emiten `contact_form_started` al primer foco y `contact_form_success` solo tras una respuesta aceptada. Se aplican las reglas existentes de consentimiento y los eventos no incluyen nombre, correo, teléfono, empresa ni mensaje.
- Se actualizó el aviso visible del formulario en ES/EN para explicar el uso de los datos para responder y el procesamiento de Formspree.
- Después de la aceptación Formspree, el formulario llama a la función Vercel `/api/hubspot-lead`; solo muestra éxito final si HubSpot también confirma el contacto, el negocio y su asociación. Si falla HubSpot, conserva los campos y reintenta sin duplicar el aviso Formspree.

## Estado de integraciones

| Área | Estado comprobado | Pendiente / límite |
| --- | --- | --- |
| Formspree | Se conserva el formulario `mgavrann`; está habilitado, el archivo de envíos está activo y Formshield aparece habilitado. | `info@datalinkcorporation.com` figura como **PENDING** en la cuenta. La notificación del flujo todavía apunta al correo anterior de la cuenta. No se cambió el destino ni se envió una prueba real porque Zoho no está autenticado y la dirección no está verificada. |
| Protección | Honeypot y Formshield del proveedor están activos. El cliente también valida formato y límites de longitud. | CAPTCHA está desactivado. La página de reglas del proveedor solo mostró una pantalla de disponibilidad/upgrade; no se verificó una regla de límite de frecuencia. No declarar esto como protección contra abuso directo al endpoint. |
| Validación de servidor | Formspree acepta o rechaza el formulario. La función Vercel valida origen, tamaño, formato y honeypot antes de llamar a HubSpot. | La validación de CRM y las verificaciones de pipeline corren en la función, pero no hay limitador persistente ni cola de servidor. La API HubSpot real no se probó. |
| Duplicados | El UUID de solicitud queda dentro del nombre del negocio; la función busca ese negocio antes de crear y comparte solicitudes en vuelo dentro de la misma instancia. | La propiedad `dealname` no es única y dos instancias Vercel pueden competir. Hace falta verificar una propiedad única ya existente o aprobar almacenamiento compartido para garantía estricta. Un fallo Formspree con respuesta ambigua todavía puede duplicar el aviso al reintentar. |
| CRM | Se añadió una función serverless para buscar/crear o actualizar el contacto, crear el negocio en `default`/`appointmentscheduled` y asociarlo. El UUID de solicitud y el nombre de etapa se verifican en el flujo. | Solo se probó con HubSpot simulado. Faltan login a la cuenta, verificación de portal/scopes y prueba con token restringido de test. `tools/oportunidades` permanece manual y no es el CRM de integración. |
| Zoho Mail | La nueva dirección aparece agregada a la cuenta de Formspree. | Falta abrir Zoho, verificar el mensaje de Formspree y seleccionar `info@datalinkcorporation.com` como destinatario en Workflow. Después se necesita una prueba ficticia real y comprobar la bandeja y el registro de Formspree. |
| Privacidad | El formulario no pide contraseñas ni datos sensibles y advierte que los datos se usan para responder. | No se encontró una política de privacidad pública enlazable. No se añadió una casilla de consentimiento ni afirmaciones legales no verificadas. Publicar una política aprobada queda pendiente. |
| Citas | Link independiente a Google Calendar; no se mezcla con el formulario de leads. | Este QA no crea ni confirma una reserva, ni verifica notificación al administrador. |

## Resultados de pruebas

- `npm run lint`: aprobado.
- `npm run typecheck`: aprobado.
- `npm run build -- --webpack`: aprobado; export estático generado.
- `python3 scripts/audit-static.py`: aprobado, 40 páginas y 0 errores.
- `npm run test:e2e:journeys`: aprobado con cinco perfiles ficticios en ES/EN, anchos móvil/tablet/escritorio, validación, formulario simulado, fallo con datos retenidos, reintento, honeypot y doble submit simultáneo. Todas las solicitudes a Formspree fueron interceptadas localmente.
- `npm run test:hubspot`: aprobado con API simulada; creación, asociación, reintento, concurrencia dentro de una instancia, etapa incorrecta, token ausente, payload inválido y origen no permitido.

Las pruebas no contactan Formspree ni HubSpot reales y no confirman correo, WhatsApp o reserva. La recepción real en Zoho sigue pendiente y no se presenta como exitosa.

## Pasos externos pendientes

1. Iniciar sesión en Zoho Mail desde el navegador y abrir el mensaje de verificación de Formspree.
2. Verificar la dirección y, en Formspree → formulario `DataLink — Consultas web` → Workflow, cambiar el destinatario a `info@datalinkcorporation.com` y guardar. Mantener intacto el correo de inicio de sesión de la cuenta y sus credenciales.
3. Enviar una solicitud ficticia autorizada desde un entorno de prueba y comprobar respuesta aceptada, aparición en Submissions y recepción en Zoho. Usar un asunto y datos que indiquen prueba.
4. Revisar opciones de CAPTCHA, rate limiting e idempotencia en el plan actual antes de prometer esas garantías. Si se requiere validación y almacenamiento confiables propios, definir una función de servidor sin contratar servicios hasta aprobar costos y límites.
5. Aprobar y publicar una política de privacidad con retención, derechos y procesadores reales antes de enlazarla al formulario.

No se publicaron cambios ni se desplegó a producción.
