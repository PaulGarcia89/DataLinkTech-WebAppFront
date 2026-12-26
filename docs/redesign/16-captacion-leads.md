# Fase 16 — Captación de oportunidades

La web mantiene `output: 'export'` para páginas y ahora suma la función serverless Vercel `api/hubspot-lead.mjs`. `src/i18n/integrations.ts` identifica el formulario Formspree existente; su notificación permanece separada de la función CRM.

El formulario solicita nombre, teléfono o correo, tipo de solicitud, servicio y, opcionalmente, empresa y descripción. Las páginas de servicio transmiten un identificador público permitido; el configurador SaaS transmite únicamente índices de módulos permitidos. No se incluyen nombres, teléfonos, correos ni descripciones en esos parámetros. Los enlaces de industria incorporan una categoría de la lista permitida. WhatsApp usa el número existente de `src/lib/content.ts` y solo el servicio, módulos o industria; no incorpora datos escritos por el visitante.

El navegador envía a Formspree sin credenciales privadas y después a la función servidor. El token de HubSpot se lee solo en runtime desde `HUBSPOT_ACCESS_TOKEN`. El formulario valida campos, usa honeypot, bloquea envíos concurrentes y permite reintentos sin borrar información. Una interrupción tras la aceptación de Formspree puede duplicar su aviso si el visitante reintenta. `contact_form_success` solo lleva ruta e idioma. Si HubSpot falla tras la aceptación Formspree, el botón reintenta CRM sin volver a llamar Formspree.

## Pendiente de comprobar antes de desplegar

- Cambiar el destinatario del formulario Formspree a `info@datalinkcorporation.com`, verificarlo desde Zoho Mail y enviar una consulta sintética para comprobar que llega al buzón. Confirmar alertas, dominios admitidos, cuota y reglas de validación del proveedor.
- Validar la función Vercel `/api/hubspot-lead` en Preview con credencial de prueba restringida. El entorno local usa solo mocks; no se copia el secreto de producción.
- La búsqueda por UUID en `dealname` vuelve idempotentes los reintentos secuenciales, pero el campo no es único. Para impedir duplicados entre instancias concurrentes, comprobar si HubSpot ya tiene una propiedad única de solicitud o aprobar una persistencia compartida. El código no crea propiedades automáticamente.
- Verificar los scopes de lectura/escritura de contactos y deals y el esquema del pipeline en la cuenta real. No confirmar registro CRM basándose en la respuesta simulada.
- La titularidad operativa del número de WhatsApp está documentada en la configuración del sitio; no se verificó externamente en esta fase. Confirmar con el propietario antes de publicarlo como verificado.
- Validar la política de privacidad aplicable, retención y tratamiento de datos con Formspree. No se ha inspeccionado la configuración efectiva de Vercel ni probado un dominio desplegado.
- No se ejecutaron pruebas de entrega al nuevo buzón de Zoho Mail ni se conectó a la cuenta HubSpot real. No afirmar que las notificaciones llegan o que el CRM está sincronizado hasta comprobarlo.
