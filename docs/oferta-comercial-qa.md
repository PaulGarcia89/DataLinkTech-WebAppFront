# Oferta comercial — preparación y pruebas

Rama local `codex/oferta-comercial`; no publicada. Se mantienen los cambios locales previos de la demo, reservas y monitoreo.

Se eliminaron del contenido compartido las tarifas antiguas y los bloques no utilizados de exclusión y testimonios sin evidencia. La web presenta tres rutas por necesidad y cotización personalizada. Los formularios preseleccionan el servicio correspondiente. La evaluación inicial de 30 minutos sigue siendo gratuita.

## Validación

- `npm run lint`, `npm run typecheck`, `npm run build -- --webpack`, `python3 scripts/audit-static.py` y `python3 scripts/audit-commercial.py`: aprobados. La auditoría general revisó 40 páginas; la auditoría comercial inspeccionó 43 HTML (incluidos errores), su texto, metadatos y JSON-LD, sin coincidencias de precios ni de las frases negativas indicadas. El detector es una ayuda, no una garantía para todos los formatos posibles.
- `tests/commercial-offers-browser.mjs`: tres rutas y preselección en ES/EN; móvil, axe, enlaces a WhatsApp y agenda; envío y error simulados, sin tráfico externo. No se creó una cita real.
- Las pruebas existentes de proxy, receptor y oportunidades pasaron (8); también las pruebas de consentimiento/formulario simulado y demo de restaurante. `tests/conversion-smoke.mjs` y `tests/posthog-browser.mjs` no arrancaron porque fijan `/usr/bin/chromium`, inexistente en esta Mac; las pruebas actuales cubren parte de esos flujos, sin sustituir la validación de PostHog real.
- Capturas: `docs/redesign/captures/oferta-comercial-escritorio.png` y `docs/redesign/captures/oferta-comercial-movil.png`.
- Se usa Webpack para compilar: el Turbopack predeterminado falló antes por una restricción de puertos locales de este entorno.

## Bloqueos antes de publicar

El formulario utiliza Formspree, no mailto. El 25 de diciembre de 2026 se verificó el formulario de la cuenta de DataLink: está habilitado, archiva envíos y una prueba ficticia apareció en el registro; el proveedor informó entrega al destinatario configurado entonces. Ahora se solicitó vincular `info@datalinkcorporation.com`, pero está pendiente de verificación en Zoho Mail y selección como destinatario del flujo. No se ha confirmado recepción en el buzón nuevo. El endpoint público verificado es el predeterminado y puede reemplazarse con `NEXT_PUBLIC_FORMSPREE_ENDPOINT`; una cadena vacía lo deshabilita. La configuración efectiva de Vercel todavía debe comprobarse antes de publicar. El plan actual solo permite acceder al archivo durante 30 días; el CRM local no se sincroniza automáticamente con Formspree, por lo que se necesita un proceso de respaldo o registro antes de ese límite.

Confirmar las condiciones de servicio y la exactitud de la información del fundador antes de publicar. El calendario público mostró horarios en la inspección previa, pero no se han probado creación, cancelación y reprogramación aisladas. Antes de publicar, revisar por separado los cambios previos no confirmados en la rama y las variables reales de Vercel. No se ha hecho push ni despliegue.
