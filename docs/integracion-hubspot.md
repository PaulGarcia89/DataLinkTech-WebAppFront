# Integración DataLink con HubSpot CRM Free

> Documento histórico del modo legacy de `69bf396`, conservado para rollback. La migración exclusiva está en [migracion-hubspot-exclusivo.md](migracion-hubspot-exclusivo.md).

## Estado

Implementación preparada para Vercel con prueba de API simulada. No se desplegó ni se llamó a HubSpot real. La cuenta aún debe autenticarse para comprobar portal, scopes, propiedades y etapa; `HUBSPOT_ACCESS_TOKEN` de producción no se descargó ni se usó en desarrollo.

## Flujo

1. El formulario envía primero a Formspree. Su aceptación conserva el aviso de correo configurado actualmente.
2. Tras la respuesta aceptada de Formspree, el navegador llama a `/api/hubspot-lead`.
3. La función valida tamaño y forma del cuerpo, origen del navegador y honeypot; lee `HUBSPOT_ACCESS_TOKEN` solo en el entorno servidor y llama a la API oficial.
4. La función verifica por API que el pipeline `default` contiene la etapa interna `appointmentscheduled` con etiqueta `Nuevo prospecto` antes de escribir.
5. Busca el contacto por email; para formularios que aportan teléfono en lugar de email, busca por teléfono y se detiene si hay varios resultados. Crea o actualiza usando las propiedades estándar `firstname`, `email`, `phone` y `company`.
6. Busca un negocio por un nombre que incluye un UUID de solicitud persistido en ese registro. Si no existe, crea un negocio con `dealname`, `description`, `pipeline` y `dealstage`; asocia el contacto mediante la API de asociaciones.
7. Si Formspree acepta pero HubSpot falla, el formulario mantiene los datos, muestra un error específico y permite reintentar solo HubSpot con el mismo UUID. La notificación de Formspree no se vuelve a enviar en ese reintento.

No se inscribe el contacto en listas ni campañas de marketing.

## Dedupe y recuperación

El UUID está en el nombre del negocio de HubSpot para que sobreviva a reinicios y reintentos secuenciales; la función busca ese nombre antes de crear. También serializa solicitudes iguales que llegan a una misma instancia de función. Esto evita el duplicado normal tras perder una respuesta y el doble clic dentro del navegador.

HubSpot no trata `dealname` como propiedad única. Dos instancias de Vercel concurrentes pueden superar la búsqueda al mismo tiempo y crear dos negocios. Por tanto, la idempotencia entre instancias todavía no es una garantía estricta. No creé propiedades en la cuenta. Para cerrar esa brecha hay que verificar si ya existe una propiedad única de solicitud en Deals; si no existe, se necesitaría autorizar su creación o añadir almacenamiento durable. La integración debe permanecer sin despliegue hasta resolverlo.

Si falla HubSpot, el registro de Formspree conserva la solicitud y el visitante puede reintentar en la misma página. No hay una cola de reintentos del servidor: los fallos que no se reintenten en la página requieren reconciliarse desde el archivo de Formspree.

## Seguridad y despliegue

- No hay valor de token en el repositorio, bundle, `.env.example` ni logs. La función solo lee `process.env.HUBSPOT_ACCESS_TOKEN`.
- El token de producción no se copia a local ni a Preview. La prueba usa un token ficticio y `fetch` simulado.
- `vercel.json` selecciona salida estática `out` y funciones de Vercel bajo `/api`; no convierte las páginas en SSR. La configuración no ha sido probada en un deployment de Preview.
- Los scopes necesarios deben permitir leer/escribir contactos y negocios y leer el pipeline. Si falta alguno, la función devuelve error sin exponer respuesta sensible.
- Formspree sigue siendo el canal de correo; su Workflow debe verificarse por separado. La verificación previa de `info@datalinkcorporation.com` y la selección de ese destinatario siguen pendientes.

## Pruebas

`npm run test:hubspot` usa solo respuestas simuladas. Comprueba creación y asociación, retry idempotente secuencial, concurrencia en la misma instancia, error de etapa, token ausente, origen no permitido y payload inválido. `tests/commercial-journeys.e2e.mjs` simula Formspree y HubSpot, incluida la recuperación de un fallo CRM sin duplicar el aviso de Formspree.

La validación posterior debe usar una credencial de prueba restringida, nunca el secreto de producción: `HUBSPOT_ACCESS_TOKEN` solo en el entorno server-side temporal autorizado. Primero inspeccionar `/account-info/v3/details` o el CRM UI para confirmar `portalId=248534843`, scopes, propiedades y etapa; luego enviar un lead `example.test`, comprobar contacto, negocio y asociación, reintentar el mismo `requestId`, confirmar que no aumenta el conteo y retirar o archivar los registros de prueba según el flujo normal de HubSpot. No ejecutar con leads reales.
