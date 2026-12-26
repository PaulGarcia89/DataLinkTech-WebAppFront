# Fase 10A — Conversión comercial y captación

## Decisión y alcance

Auditoría del código y la documentación local; no se han probado proveedores reales ni modificado el sitio público. La propuesta bilingüe `/design-lab/conversion/` es un prototipo aislado: valida datos en memoria, permite cambiar entre servicios y SaaS y nunca los transmite ni almacena. El mensaje de revisión no representa un envío exitoso. No se ha conectado ningún proveedor ni modificado la arquitectura, campañas o backend.

## Inventario de canales e integraciones

| Elemento | Evidencia en el repositorio | Estado y límites |
|---|---|---|
| Formulario de contacto | `src/components/contact-form.tsx` | Valida nombre, email, servicio y mensaje y abre `mailto:`; el visitante debe enviar el correo. No confirma recepción. El evento es `contact_email_click`, no lead. |
| Formspree | `src/i18n/integrations.ts` contiene endpoint público predeterminado; `docs/CONTACTO-Y-RESERVAS.md` documenta cuenta y destinatario | `formEndpoint()` no se usa en el formulario actual: tener endpoint configurado no implica envío. Documentos anteriores que describen el formulario como conectado no coinciden con el código actual. Recepción, dominio permitido, protección y plan pendientes de comprobar por el propietario. No se envió una prueba. |
| Email, teléfono y WhatsApp | `src/lib/content.ts`; enlaces en Contacto y componentes compartidos | Canales publicados en el código. El clic no confirma mensaje, llamada ni entrega. El número está configurado en código, no se ha podido verificar externamente como cuenta empresarial activa. |
| Agenda | `bookingUrl()` en `src/i18n/integrations.ts`, `BookingLink` y `Consultation`; predeterminado Google Calendar y reemplazo por variable | Hay enlace, pero disponibilidad y reserva completa no se han comprobado. El evento `booking_open` mide apertura, no cita. Si no hay URL, existen alternativas de contacto. |
| GA4 | `src/i18n/analytics.ts`, `analytics-consent.tsx`, `contact-events.tsx`; ID público en código | El script se carga después de aceptar estadísticas; páginas y eventos usan ruta sin query/hash y no contenido de formularios. `docs/MEDICION-CONTACTOS.md` registra una comprobación histórica, no una prueba actual. |
| Meta Pixel, GTM, CAPI | Búsqueda en fuentes de aplicación | Sin implementación identificada. La URL `googletagmanager.com/gtag/js` del tag GA4 no demuestra que exista un contenedor GTM. No hay identificador de Pixel identificado. |
| Consentimiento | `analytics-consent.tsx` y clave en `analytics.ts` | Preferencia local de estadísticas con aceptar/rechazar y retirada; publicidad no está activada en esta implementación. No equivale a un sistema general de consentimiento comercial o publicitario. |
| UTM / atribución | Búsqueda en fuentes | No se encontró captura ni persistencia comercial de UTM. No se habilitó en 10A. |
| CRM, ManyChat, webhooks, n8n/Make | Búsqueda en fuentes de aplicación | Sin integración activa identificada. `docs/commercial-ecosystem.md` menciona un registro manual independiente, no una integración automática de la web. |
| Variables públicas | `.env.example`, `integrations.ts`, formulario | `NEXT_PUBLIC_FORMSPREE_ENDPOINT`, `NEXT_PUBLIC_BOOKING_URL`; se incorporan al compilar. El correo corporativo se centraliza en `contact.email` dentro de `src/lib/content.ts`. La configuración efectiva de Vercel no fue inspeccionada. Ninguna variable pública debe contener secretos. |
| SaaS | Componentes de plataforma y `docs/redesign/07*` | Existe presentación comercial; no se ha verificado un configurador real conectado al producto ni se implementa transmisión de módulos. No asumir funciones, disponibilidad o precios. |

## Arquitectura recomendada

Separar línea de servicios y SaaS, pero compartir contrato de datos, validación accesible y adaptador de proveedor. El modelo propuesto está en `design-lab/lib/leads.ts`; incluye ID y fechas, estado, línea, contacto mínimo, contexto, módulos, campaña y preferencias, con consentimiento promocional opcional y separado. Estos campos son un contrato futuro, no almacenamiento ni prueba de consentimiento.

```mermaid
flowchart LR
  A[Servicio o plataforma] --> B[Formulario contextual]
  B --> C[Validación local]
  C --> D[Proveedor autorizado]
  D -->|aceptación confirmada| E[Lead recibido]
  D -->|error| F[Reintento conservando campos]
  E --> G[Seguimiento comercial autorizado]
  H[Consentimiento de medición] --> I[Eventos sin datos personales]
  E --> I
```

Para 10B: permitir prefijar opciones mediante identificadores en lista permitida, sin datos personales en URLs; validar longitud y procedencia; permitir edición. Crear ID de solicitud e idempotencia en servidor/proveedor cuando sea viable; evitar doble clic en cliente no evita duplicados de red. Confirmar que una respuesta del proveedor significa aceptación, no entrega al buzón. Gestionar fallos sin perder campos. Añadir validación y sanitización de servidor, spam/rate limiting, protección de claves y política de retención antes de operar. No usar `localStorage` como almacén de leads.

Para atribución posterior: limitar UTM a listas de caracteres y longitud, no aceptar datos personales, duración corta y eliminación definida; recoger y conservar solo con base y preferencias aplicables. No configurar en este prototipo. No afirmar que el clic de WhatsApp es conversación o que abrir agenda confirma reunión.

## Comparación de recepción

| Alternativa | Coste y mantenimiento | Compatibilidad y seguridad | Integración y límites |
|---|---|---|---|
| Formspree existente | Plan gratuito para pruebas con cuota; planes y condiciones sujetos a revisión. Menor mantenimiento propio. | Compatible con web estática mediante endpoint HTTPS; protección antispam del proveedor, revisar configuración, privacidad y retención. | Ruta de menor cambio candidata, pero endpoint sin uso actual y aceptación/entrega sin comprobar. Integraciones dependen del plan. |
| CRM externo con formulario | Planes y límites variables; administración y revisión contractual continuas. | Incrustación o endpoint puede funcionar con exportación estática; revisar dominios, privacidad, antiabuso y permisos. | Seguimiento centralizado, pero requiere cuenta, configuración y autorización. No suponer que el plan gratis tenga automatizaciones necesarias. |
| Endpoint serverless independiente | Coste variable por uso, desarrollo y operación propios. | Debe alojarse por separado del export estático y configurar CORS, validación, rate limiting y secretos en servidor. | Mayor control e integración; más responsabilidad y mantenimiento. No añadir API dinámica a `output: export`. |
| Backend comercial existente / webhook seguro | Coste y complejidad dependen del sistema y titular. | Necesita contrato autenticado, verificación de firma y gestión de secretos; nunca exponer webhook privilegiado en el navegador. | Adecuado solo tras autorización y revisión del backend; no se ha comprobado disponibilidad. |
| `mailto:` actual | Sin proveedor adicional; depende del cliente de correo del visitante. | Compatible con export estático, pero no ofrece validación de recepción, antispam de servidor ni confirmación. | Alternativa manual; no debe contabilizarse como lead recibido. |

Recomendación: evaluar primero la cuenta Formspree ya documentada con el propietario, revisar plan, protección, retención y recepción mediante prueba autorizada; después decidir si se aprueba el adaptador en 10B. [Precios y límites oficiales de Formspree](https://formspree.io/plans/); [Next.js: límites de exportación estática](https://nextjs.org/docs/app/guides/backend-for-frontend). No se contratará ni activará nada en 10A.

## Matriz de eventos propuesta para 10C

| Evento interno | Qué representa | Destino / regla futura |
|---|---|---|
| `service_view`, `industry_view`, `project_view` | Visualización de contenido | GA4 con consentimiento; no conversión. |
| `whatsapp_click`, `schedule_click` | Clic en canal o agenda | GA4 con consentimiento; intención, no conversación ni reserva. Evitar duplicar `contact_whatsapp_click` y `booking_open` existentes. |
| `form_start`, `form_step_complete` | Interacción o avance real | GA4 con consentimiento, sin datos de campos. |
| `form_submit_error` | Error de red o proveedor | Evento técnico sin PII ni respuesta sensible. |
| `form_submit_success` | Proveedor confirma aceptación | Una sola conversión principal por solicitud; conciliar con `contact_form_success` existente. Meta `Lead` solo tras aceptación, no por clic. |
| `quote_request`, `demo_request` | Tipo de solicitud | Propiedad o evento secundario de la misma solicitud; no duplicar conversión principal. |
| `saas_module_select` | Selección real de módulo | Solo si existe configurador verificado; sin datos personales. |
| `appointment_booked` | Reserva confirmada por proveedor | Solo con señal autenticada y confirmada; nunca por apertura. |
| Cliente adquirido | Estado comercial confirmado | Proceso CRM/servidor futuro; no inferir en navegador. |

Los nombres, correos, teléfonos y mensajes no deben enviarse a analítica. Revisar políticas de [Google Analytics](https://developers.google.com/analytics/policy) y la configuración concreta de cada plataforma antes de activar etiquetas. No se han añadido eventos, scripts ni Pixel en 10A.

## Privacidad, consentimiento y operación futura

Distinguir respuesta a consulta solicitada, comunicaciones promocionales y publicidad. Un permiso de marketing, si se utiliza, debe ser opcional, separado, sin premarcar y documentado; no impedir cotizar por rechazar publicidad. Revisar aviso de privacidad, proveedor, transferencias, plazos de retención y derechos por jurisdicción con asesoría durante la fase 11. CAN-SPAM distingue finalidad y establece condiciones para mensajes comerciales ([FTC](https://www.ftc.gov/legal-library/browse/statutes/controlling-assault-non-solicited-pornography-marketing-act-2003-can-spam-act)); las reglas sobre tecnologías de seguimiento varían por jurisdicción, por ejemplo la [guía británica ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/). No se declara cumplimiento legal integral.

## Pruebas y pendientes

Prototipo local: comprobadas validación de campos vacíos, revisión con datos ficticios y alternancia ES/EN. Capturas de página completa: `screenshots/10a-desktop.png` y `screenshots/10a-mobile.png`. No se han probado recepción de correo, red/proveedor, duplicados en servidor, eventos reales, consentimiento por jurisdicción, atribución, agendamiento completo o integración de módulos; requieren proveedor aprobado y entorno autorizado. Tampoco se ha realizado auditoría WCAG o rendimiento completa.

Validación técnica: `npm run lint` y `npm run typecheck` pasaron. `npm run build` con Turbopack quedó detenido en compilación y se interrumpió; `npm run build -- --webpack` terminó correctamente. `python3 scripts/audit-static.py` informó 40 páginas y cero errores. La validación externa de recepción y la prueba de comportamiento de errores de proveedor siguen pendientes hasta autorizar un proveedor real.
