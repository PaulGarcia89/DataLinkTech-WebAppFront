# Demo comercial para restaurantes

La sección se encuentra en `/industrias/restaurantes/#demo-restaurante` y en su equivalente `/en/industrias/restaurantes/#demo-restaurante`. Los mensajes y el resumen son datos ficticios locales: no se conecta a WhatsApp, no recoge datos personales y no crea pedidos ni reservas. El alcance e integraciones reales se acuerdan por separado.

La demo ofrece reserva de mesa y pedido semanal. Al finalizar, el enlace abre contacto con `service=ia-y-automatizacion` y el formulario preselecciona ese servicio. Los eventos `demo_started`, `demo_completed` y `demo_cta_clicked` se emiten una vez por acción mediante la integración GA4 existente únicamente si el consentimiento está concedido; no incluyen texto de la conversación ni datos de contacto. GA4 puede utilizar identificadores de cliente y, por tanto, no debe describirse como anonimato absoluto. No hay envío a PostHog desde estos eventos.

## Comprobaciones

- `tests/demo-existing-flows.mjs`: con el servidor local iniciado con `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/test123`, intercepta las solicitudes externas y comprueba rechazo/aceptación de estadísticas, enlace de agenda y respuesta simulada del formulario. No demuestra recepción real en Formspree ni una cita real. La propiedad de Analytics y la agenda existentes fueron inspeccionadas en la fase anterior; la confirmación completa de cita y la recepción real del formulario siguen pendientes.
- `tests/restaurant-demo-browser.mjs`: prueba ambos recorridos, respuesta al consentimiento, un evento por acción, selección del servicio y URL en ES/EN, foco y teclado, movimiento reducido y tamaños 375 y 1440. Ejecuta axe en el componente antes y después de completarlo. Todas las solicitudes externas se bloquean. Para reproducir: `DEMO_BASE_URL=http://localhost:3188 node tests/restaurant-demo-browser.mjs` con `out` servido en ese puerto; `CHROME_PATH` permite elegir Chrome.
- Evidencia visual: `docs/redesign/captures/demo-restaurante-movil.png` y `docs/redesign/captures/demo-restaurante-escritorio.png`.
- Lighthouse móvil sobre la exportación local: rendimiento 73/100, accesibilidad 100/100, LCP 6,7 s, CLS 0,003 y bloqueo total 10 ms. Una medición local no representa todos los dispositivos ni condiciones. Lighthouse detectó CSS y JavaScript sin usar en la página completa; queda margen de mejora de rendimiento a nivel de página.
- `npm run lint`, `npm run typecheck`, `npm run build -- --webpack` y `python3 scripts/audit-static.py`: 40 páginas, cero errores de auditoría. Se usó Webpack porque Turbopack falló al abrir un puerto interno en este entorno.

## Pendiente antes de publicar

Confirmar el proveedor y destinatario del formulario, las variables de Vercel y la recepción real mediante una prueba autorizada. Verificar una reserva real en una agenda de prueba aislada, además de cancelación y reprogramación; el enlace al calendario por sí solo no demuestra una cita confirmada. Confirmar que el identificador GA4 pertenece a la propiedad deseada, revisar política de privacidad y verificar la recepción de los nuevos eventos en el entorno de prueba con consentimiento. Los cambios previos no confirmados de monitoreo y reservas siguen en el árbol y deben revisarse por separado antes de cualquier despliegue.
