# Cambio de correo corporativo

## Cambio aplicado

El correo público se centraliza en `contact.email`, dentro de `src/lib/content.ts`, con destino `info@datalinkcorporation.com`. El pie, la página de contacto y los datos estructurados SEO/JSON-LD consumen esa configuración. Se eliminaron las referencias al correo público anterior y la variable de entorno obsoleta que podía producir una discrepancia.

## Integraciones

- Formspree conserva el endpoint existente y la cuenta de autenticación. Se agregó la nueva dirección como correo vinculado y el proveedor envió un enlace de verificación.
- La verificación de esa dirección en Zoho Mail y su selección en la acción de notificación de Formspree están pendientes. Hasta entonces, el flujo de Formspree conserva su destinatario anterior y no se puede afirmar que la entrega llegue a Zoho.
- No se cambiaron credenciales, OAuth, conexiones técnicas ni cuentas Gmail.
- No se cambió la configuración de producción de Vercel ni se desplegó el sitio.

## Validación local

- `npm run lint`: aprobado.
- `npm run typecheck`: aprobado.
- `npm run build -- --webpack`: aprobado; exportó 40 páginas.
- `python3 scripts/audit-static.py`: 40 páginas, cero errores.
- `npm run test:e2e:journeys`: aprobado con cinco perfiles ficticios en ES/EN y tamaños móvil, tablet y escritorio. Formspree se interceptó; no se envió ningún mensaje a clientes ni a proveedores.
- Búsqueda estática: no se encontraron referencias al correo anterior ni a `NEXT_PUBLIC_CONTACT_EMAIL`; las 40 páginas HTML exportadas incluyen el correo nuevo.

## Paso pendiente

Iniciar sesión en Zoho Mail, abrir el mensaje de verificación de Formspree y confirmar la dirección. Después, seleccionar `info@datalinkcorporation.com` en la acción de correo del flujo `DataLink — Consultas web` y ejecutar una prueba sintética para comprobar la llegada al buzón. No publicar en producción antes de la autorización del propietario.
