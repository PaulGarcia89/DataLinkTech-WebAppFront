# Evaluaciones comerciales: estado de implementación

Rama `codex/reservas-evaluaciones`. Preparación local; no hay despliegue ni automatización activa.

## Verificado el 25 de diciembre de 2026

La página pública de Google Calendar configurada en `bookingUrl()` abre y muestra citas de 30 minutos en America/New_York. En la configuración de la agenda se observó disponibilidad semanal de 08:00 a 22:00 los siete días, ventana de 4 horas a 60 días y «Check calendars for availability» activo para el calendario principal. El formulario pide nombre, apellido, email, teléfono y canal preferido. Se inspeccionó sin reservar ni guardar cambios. No se probó la concurrencia, cancelación, reprogramación, correo, ni la consulta de calendarios adicionales; el calendario principal es el único observado. Confirmar que ese horario corresponde a la disponibilidad real.

El sitio es una exportación estática. El CRM `tools/oportunidades` conserva registros solo en localStorage de un perfil de navegador y no recibe eventos de Calendar. El servicio anterior de Telegram no está desplegado ni conectado a la agenda. No existe un evento de confirmación autenticado ni un canal de recordatorios del cliente verificado. Es inseguro afirmar que la integración existe o marcar un lead como agendado por abrir el enlace.

## Cambios locales

La tarjeta de contacto explica el alcance de la evaluación, preparación y la necesidad de completar la reserva en Google Calendar, en ES/EN. El registro local admite el estado **Evaluación agendada** de forma manual sin alterar registros existentes; no es sincronización automática.

## Trabajo necesario antes de activar

1. Definir un almacenamiento privado accesible al proceso de integración y una estrategia de migración o sincronización del CRM local, con copia de respaldo y deduplicación revisable. El localStorage actual no permite que un proceso remoto actualice automáticamente los leads.
2. Usar la confirmación de Calendar como fuente autorizada. Comprobar cómo identificar sin ambigüedad las reservas frente a eventos personales, cambios y cancelaciones; no transmitir descripciones de eventos personales. La comprobación incremental debe manejar paginación, tokens caducados y reintentos. Google indica que los disparadores de Calendar notifican cambios pero no identifican el evento: https://developers.google.com/apps-script/guides/triggers/events.
3. Preparar una agenda y cuentas de prueba aisladas, verificar disponibilidad y concurrencia, cambios, cancelaciones, horario de verano e imposibilidad de divulgar citas personales. No usar datos reales ni enviar mensajes a clientes durante pruebas.
4. Recoger servicio, tipo de negocio, problema y modalidad en el sistema de reservas sin exigir que el usuario vuelva a escribir sus datos. Verificar capacidades y límites de la cuenta gratuita antes de escoger integración; la página actual solo pide los campos observados arriba.
5. Vincular cita confirmada a un lead, mantener historial y prevenir duplicados con reglas para contactos ambiguos. Las cancelaciones y reprogramaciones deben reconciliarse sin destruir datos existentes.
6. Implementar una cola persistente privada para avisos de Telegram y registro de envíos y errores, sin almacenar token en código. Telegram puede aceptar un envío antes de que una respuesta de red falle: un reintento puede duplicarlo, por lo que no se puede garantizar entrega exactamente una vez solo con el cliente HTTP. Añadir supervisión y reconciliación.
7. Comprobar el canal autorizado y la disponibilidad gratuita de confirmaciones y recordatorios del proveedor. No enviar mensajes promocionales. Revisar privacidad, permisos mínimos, retención y cuotas.
8. Probar de extremo a extremo en entorno aislado, documentar evidencia y solicitar aprobación antes de publicar.

Google describe la configuración de duración y campos de reserva y advierte que algunas funciones requieren suscripción: https://support.google.com/calendar/answer/10729749. Apps Script tiene cuotas que pueden interrumpir ejecuciones: https://developers.google.com/apps-script/guides/services/quotas.
