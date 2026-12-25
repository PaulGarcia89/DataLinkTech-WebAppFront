# Conversión: integración y revisión antes de publicar

El sitio usa `output: export` y no tiene API propia ni base de datos. El formulario envía al formulario público de Formspree verificado en la cuenta de DataLink. La variable `NEXT_PUBLIC_FORMSPREE_ENDPOINT` permite sustituirlo y una cadena vacía lo deshabilita. El 25 de diciembre de 2026 se confirmó un envío ficticio desde el entorno local y el panel indicó que la notificación al correo de DataLink fue entregada. El plan actual solo permite acceder a los envíos archivados durante 30 días; el CRM local no se sincroniza automáticamente.

Antes de publicar:

- Verificar la configuración efectiva de Formspree en cada entorno de Vercel y reconstruir cuando corresponda. No poner credenciales privadas en variables `NEXT_PUBLIC`.
- Verificar con el proveedor almacenamiento y retención, control de acceso, validación del servidor, protección contra spam, límites distribuidos, deduplicación e idempotencia, notificaciones y tratamiento de datos. El cliente impide pulsaciones mientras envía, pero no garantiza deduplicación entre solicitudes o después de un error de red. Si el servicio no cubre los requisitos, integrar un backend y almacén persistente apropiados antes de activar el formulario.
- Comprobar consentimiento y política de privacidad con el responsable del negocio. Probar envío y notificación con datos de prueba autorizados y verificar tanto éxito como fallos; no confundir aceptación HTTP con entrega de notificación.
- Confirmar que el número de WhatsApp pertenece a la empresa y que el calendario abre el evento correcto, muestra disponibilidad y permite completar una reserva. El acceso externo desde el entorno estaba bloqueado.
- Confirmar disponibilidad real de los módulos SaaS y los detalles comerciales, tiempos de servicio y ejemplos publicados. No restaurar testimonios o casos sin respaldo.
- Repetir auditorías de accesibilidad y rendimiento sobre una compilación de producción y hacer QA manual móvil y teclado. Los resultados Lighthouse en modo desarrollo no equivalen a producción.
- Los eventos existentes respetan el consentimiento de analítica. `evaluation_started` registra el primer cambio en el formulario y `contact_form_success` solo una respuesta HTTP exitosa; la reserva no se cuenta como confirmada al hacer clic. No se envían datos del formulario a analítica.

Prueba local aislada del cliente: arrancar con `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/test123 npm run dev -- --port 3100`, y ejecutar `node tests/conversion-smoke.mjs`. La prueba intercepta la URL y no envía solicitudes al proveedor. No valida controles del servidor ni confirma la cuenta real.
