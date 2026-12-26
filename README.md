# DataLink Tech Corp

Web corporativa en español con Next.js (App Router), TypeScript, Tailwind CSS y Lucide. Doce páginas con exportación estática publicada en Vercel.

## Desarrollo

Requiere Node.js 22 o superior.

```sh
npm ci
npm run dev
```

## Validación y publicación

```sh
npm run lint
npm run typecheck
npm run build
python3 scripts/audit-static.py
```

La compilación genera `out/`. Para revisarla: `npm run preview`.

La rama `main` despliega producción en Vercel, proyecto `data-link-tech-web-app-front`. Las ramas de trabajo generan previews antes de promover cambios. El dominio se administra en Cloudflare y apunta a Vercel. Sitio público: https://www.datalinkcorporation.com/.

## Páginas

`/`, `/soluciones/`, `/industrias/`, `/industrias/restaurantes/`, `/ia-y-automatizacion/`, `/marketing-digital/`, `/software-a-medida/`, `/redes-e-infraestructura/`, `/seguridad-y-control/`, `/soporte-it/`, `/nosotros/`, `/contacto/`.

## Sistema de diseño

El rediseño de 2026 se documenta en [docs/rediseno-identidad-2026.md](docs/rediseno-identidad-2026.md).

- Tokens y planos de color: `src/styles/tokens.css`.
- Estilos completos: `src/app/globals.css`.
- Iconografía propia de marca: `src/components/icons.tsx`.
- Visuales interactivos: `src/components/visuals/`.
- Secciones de página: `src/components/home/sections.tsx`.

Cada sección declara un plano (`plane-deep`, `plane-navy`, `plane-paper`, `plane-white`) que redefine las variables de color de su contenido. Los componentes no fijan colores propios: heredan los del plano.

## Contenido y contacto

- Servicios, sectores, método, pilares y datos de contacto: `src/lib/content.ts`.
- Logo horizontal original: `public/datalink-logo.png`.
- Isotipo con fondo transparente para fondos oscuros: `public/datalink-isotipo.png`.
- Imagen social: `public/opengraph-image.png`, regenerable con `node scripts/generate-og.mjs`.
- Correo corporativo: `info@datalinkcorporation.com` (configurado en `src/lib/content.ts`).
- Teléfono y WhatsApp: `+1 (786) 402-2741`.

El formulario envía solicitudes a Formspree y después sincroniza el lead con HubSpot por la función servidor `api/hubspot-lead.mjs`. La confirmación completa solo aparece si ambos pasos responden como aceptados; si HubSpot falla, el formulario conserva los datos y permite reintentar la sincronización sin volver a enviar la notificación de Formspree. Formspree conserva la notificación por correo; su destinatario y entrega deben verificarse en el panel y el buzón. El sitio no implementa un CRM ni un almacén de leads propio. WhatsApp, teléfono y correo directo siguen disponibles.

En Vercel, `vercel.json` sirve `out/` como sitio estático y despliega la función `/api/hubspot-lead`. El token `HUBSPOT_ACCESS_TOKEN` debe existir solo como secreto de runtime del servidor. Para validar la lógica sin credenciales, ejecuta `npm run test:hubspot`; el E2E con proveedores interceptados se ejecuta con `npm run test:e2e:journeys`.

Los textos son una propuesta y deben revisarse antes de publicar. No se incluyen cifras comerciales, plazos ni testimonios inventados. La configuración incluye títulos por página, datos estructurados, sitemap, robots, página 404, navegación móvil y respeto a la preferencia de movimiento reducido.

### Idiomas

El contenido fuente en español vive en `src/app/(es)`, `src/components` y
`src/lib`. Las traducciones revisadas están en `src/i18n/en.json`.
`npm run i18n:generate` genera las páginas `/en/` y sus componentes a partir
del mismo código; se ejecuta automáticamente antes de `dev`, `build` y
`typecheck`. No editar `src/generated` ni `src/app/en` directamente.

El selector conserva la página actual. Cada idioma tiene su atributo `lang`,
metadatos, canonical y enlaces `hreflang`; el sitemap incluye ambas versiones.
Después de cambiar textos, actualizar el diccionario y comprobar que no queden
textos españoles en las páginas inglesas. Validar con `npm run lint`,
`npm run build` y `python3 scripts/audit-static.py`.

## Migración de captura exclusiva HubSpot (no activada)

El modo actual se conserva para reversión. La candidata sin Formspree, flags, requisitos de Preview, límites y autorización de corte están en [migracion-hubspot-exclusivo.md](docs/migracion-hubspot-exclusivo.md). No interpretar las pruebas simuladas como recepción real en CRM, Telegram o Zoho.
