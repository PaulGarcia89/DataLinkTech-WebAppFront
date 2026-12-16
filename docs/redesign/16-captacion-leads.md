# Fase 16 — Captación de oportunidades

La web mantiene `output: 'export'`; no dispone de un servidor propio de recepción. `src/i18n/integrations.ts` identifica un formulario Formspree existente, documentado con destinatario DataLink. El propietario confirmó su titularidad y autorizó una prueba sintética. El proveedor respondió HTTP 200 con `ok: true`; posteriormente se comprobó desde el formulario local que la interfaz recibe esa respuesta. Esto confirma aceptación por Formspree, no entrega al buzón ni lectura por el equipo.

El formulario solicita nombre, teléfono o correo, tipo de solicitud, servicio y, opcionalmente, empresa y descripción. Las páginas de servicio transmiten un identificador público permitido; el configurador SaaS transmite únicamente índices de módulos permitidos. No se incluyen nombres, teléfonos, correos ni descripciones en esos parámetros. Los enlaces de industria incorporan una categoría de la lista permitida. WhatsApp usa el número existente de `src/lib/content.ts` y solo el servicio, módulos o industria; no incorpora datos escritos por el visitante.

El envío usa HTTPS directamente al endpoint público del proveedor, sin credenciales privadas en el navegador. El formulario valida campos en cliente, incluye honeypot, bloquea envíos concurrentes y permite reintentar sin borrar información. Una interrupción de red puede ocurrir después de la aceptación: el mensaje de error advierte de la posible duplicación. El evento `contact_form_success` se emite únicamente tras respuesta `ok: true`, y solo contiene ruta e idioma. La selección SaaS redirige al formulario; Calendar sigue siendo una alternativa independiente.

## Pendiente de comprobar antes de desplegar

- Comprobar en el panel Formspree que las dos pruebas sintéticas aparecen y que se recibió la notificación en `datalinkprotech@gmail.com`; confirmar alertas, dominios admitidos, cuota y reglas de validación del proveedor.
- Verificar y configurar en Formspree la protección antispam y las reglas de validación del lado del proveedor. Un honeypot y validación del navegador no protegen por sí solos de solicitudes directas. Formspree documenta [honeypot y protección de spam](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/).
- La prevención de dobles clics solo funciona en la sesión actual. No se ha verificado un mecanismo de idempotencia de extremo a extremo; reintentos tras una respuesta perdida pueden duplicar solicitudes. Se necesita soporte del proveedor o un backend seguro para garantizar deduplicación.
- La titularidad operativa del número de WhatsApp está documentada en la configuración del sitio; no se verificó externamente en esta fase. Confirmar con el propietario antes de publicarlo como verificado.
- Validar la política de privacidad aplicable, retención y tratamiento de datos con Formspree. No se ha inspeccionado la configuración efectiva de Vercel ni probado un dominio desplegado.
- No se ejecutaron pruebas de entrega en Gmail, rate limiting real, CAPTCHA, fallos de red ni integración con un CRM. No afirmar que las notificaciones llegan o que las protecciones están activadas hasta comprobarlo.
