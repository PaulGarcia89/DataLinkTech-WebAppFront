# Fase 02 — Identidad visual y Design Lab

Fecha: 11 de diciembre de 2026. Base: [auditoría de fase 01](01-audit-and-architecture.md). Decisión actualizada en fase 03: paleta A Graphite & Cobalt y combinación tipográfica 03 Técnica (sistema / monoespaciada). La selección anterior de C fue sustituida por esta instrucción posterior. Ninguna función, resultado o interfaz conceptual constituye una promesa de producto.

## Cómo abrir el laboratorio

Desde la raíz del repositorio, con las dependencias existentes:

```sh
./node_modules/.bin/next dev design-lab --hostname 127.0.0.1 --port 3101
```

Abrir [http://127.0.0.1:3101/design-lab/](http://127.0.0.1:3101/design-lab/). Es una aplicación Next separada, fuera del `src/app` de producción; el build principal no incorpora la ruta. Escucha solo en la máquina local con el comando anterior. Su metadata incluye `noindex`, que es una defensa adicional, no un mecanismo de privacidad. No desplegar la aplicación del laboratorio por separado. No modifica navegación, rutas, formularios, integraciones, i18n ni estilos del sitio.

## Dirección y referencias

El lenguaje propuesto es **ingeniería editorial**: composición asimétrica, divisores precisos, módulos de información, planos claros y oscuros y diagramas con etiquetas. Las líneas conectan una operación, sus sistemas y su información; no son partículas decorativas. Los elementos de interfaz se identifican como conceptuales. La dirección conserva una relación con la identidad azul actual sin obligar a elegirla.

Referencias consultadas en fase 01: [Apple](https://www.apple.com/) (foco por producto), [Stripe](https://stripe.com/) (familias de productos y soluciones), [Linear](https://linear.app/) (interfaz próxima a la propuesta), [Vercel](https://vercel.com/) (agrupación de capacidades) y [Framer](https://www.framer.com/) (mostrar tareas del producto). En [IBM](https://www.ibm.com/) se observó organización de ofertas complejas por resultados y productos. La página de [Palantir](https://www.palantir.com/) no ofreció contenido suficiente en la lectura textual disponible; su análisis visual queda pendiente. Son principios, no reproducciones. La consulta UI/UX aportó prioridades de legibilidad, foco y movimiento reducido; se descartaron sus sugerencias genéricas de vidrio y cambio automático de marca.

## Tres propuestas cromáticas

Cada tema define tokens semánticos en `design-lab/styles/lab.css`: `--bg`, `--surface`, `--ink`, `--muted`, `--border`, `--dark`, `--dark-raised`, `--on-dark`, `--dark-muted`, `--accent`, `--accent-hover`, `--on-accent`, `--focus`, `--positive` y `--positive-bg`. Interacción: primario con acento, hover más oscuro, secundario delineado, foco con contorno de 3 px y deshabilitado diferenciado; estado positivo combina texto e icono. Son tokens del laboratorio, aislados de `tokens.css` y de los planos actuales.

| Token | A Graphite & Cobalt | B Carbon & Copper | C Midnight & Steel |
|---|---|---|---|
| Fondo / superficie | `#F4F6F8` / `#FFFFFF` | `#F2F0EC` / `#FAF9F6` | `#F2F5F7` / `#FFFFFF` |
| Texto / secundario | `#111418` / `#46515E` | `#151515` / `#514A45` | `#101D2B` / `#40576A` |
| Oscuro / elevado | `#111418` / `#252C35` | `#151515` / `#303030` | `#101D2B` / `#24384A` |
| Borde | `#AAB4C0` | `#AEA39A` | `#9BAEBD` |
| Acción / hover | `#2458E5` / `#183FA9` | `#874A26` / `#66371B` | `#006C64` / `#00524C` |
| Texto sobre acción | blanco | blanco | blanco |

B oscurece el cobre inicial `#B87345` para acciones con texto blanco; C oscurece el verde inicial `#008C82` con el mismo fin. Los acentos originales pueden valorarse como elementos grandes o decorativos solo tras comprobar su contexto. A usa el cobalto propuesto. El gris acero `#8495A5` de C es referencia de marca, no se usa automáticamente para texto pequeño.

Cálculo de contraste de pares principales: blanco sobre acción A **5,83:1**, B **6,91:1**, C **6,31:1**; texto secundario sobre fondo A **7,46:1**, B **7,64:1**, C **6,88:1**; estado positivo **6,24:1**. Estas comprobaciones no certifican todas las combinaciones, controles o estados WCAG 2.2 AA.

**Recomendación para explorar:** A, por su relación con el azul actual, claridad de acción y versatilidad entre software e infraestructura. B ofrece una personalidad más cálida y consultiva; C refuerza la asociación con infraestructura y operación. El cliente seleccionó posteriormente A como dirección cromática para continuar el diseño.

## Tipografía

El proyecto dispone de Poppins y Montserrat locales. Poppins aporta personalidad en titulares, aunque su geometría y peso pueden resultar prominentes; Montserrat tiene continuidad con la marca, pero requiere moderar longitud y densidad en cuerpo. Las tres combinaciones se pueden seleccionar realmente en el laboratorio sin descargar fuentes:

1. **Editorial:** Poppins 600 para títulos + Montserrat 400/600 para texto; monoespaciada del sistema para etiquetas y datos técnicos.
2. **Geométrica:** Montserrat 600 para títulos + sans del sistema para cuerpo; monoespaciada para datos.
3. **Técnica:** sans del sistema para títulos y cuerpo + monoespaciada para datos y etiquetas; ofrece buena disponibilidad sin nuevas fuentes, con apariencia variable por plataforma.

Geist e Inter merecen evaluación futura por legibilidad de producto; Manrope por tono accesible; IBM Plex Sans por carácter técnico y Space Grotesk para acentos editoriales. No se cargan ni se simulan como si estuvieran instaladas; requieren comprobar licencia, cobertura español/inglés, archivos locales, pesos, métricas y rendimiento antes de incorporarlas. Mantener máximo dos familias más una monoespaciada funcional.

Escala de referencia: display `clamp(2.8rem,5.1vw,5.8rem)`; H1 `clamp(2.6rem,4.6vw,5.2rem)`; H2 `clamp(2rem,3.2vw,3.65rem)`; H3 `clamp(1.35rem,1.35vw,1.65rem)`; H4 1.2rem, H5 1.05rem y H6 1rem; cuerpo 1rem/1.6; secundario hereda cuerpo; etiquetas técnicas .72rem; botones .8rem y altura mínima 48px. Los números y datos técnicos usan monoespaciada; validar legibilidad de texto pequeño en dispositivos reales. Mantener los títulos al servicio del mensaje.

## Composición y componentes

- Contenedor máximo 1320px; márgenes `clamp(20px,5vw,72px)`. Grid de dos columnas asimétricas para narrativa/producto y tres para servicios; se apila en móvil.
- Espaciado basado en 8px, con secciones `clamp(72px,8vw,128px)`, separación de paneles de 16px y espacio editorial proporcional. Radio predeterminado 4px, bordes de 1px; sombra discreta solo en vista de producto.
- Alternar superficies por cambio de tema o contexto, no mediante una secuencia obligatoria; media 16:9 cuando se use fotografía o video, con fuentes y permisos validados. La muestra de media es un contenedor conceptual, no un video real.
- Componentes React iniciales: `Button`, `Label`, `SectionHead`, `ServiceCard`, `Diagram`, `ProductPreview`, paneles editoriales, tarjeta de producto, medio 16:9, campos y selector, estado con texto, ayuda desplegable, acordeón, pestañas, diálogo nativo y CTA. Los ejemplos de ayuda usan `details`, no un tooltip flotante: para un tooltip real se requiere diseño y prueba independiente. No hay formulario conectado.
- La biblioteca es una base local del laboratorio, no una API de producción acabada: algunos patrones están compuestos dentro de `DesignLab` y necesitan extracción, variantes y pruebas antes de su adopción. Las tarjetas de servicio son muestras informativas, sin enlaces simulados.

## Movimiento y accesibilidad

Existe transición de 180ms para acciones y desplazamiento breve en hover. `prefers-reduced-motion` elimina movimiento y desplazamiento suave. Para futuras implementaciones: aparición progresiva opcional con contenido visible por defecto; transición de estado 150–200ms; diagrama y flujo animados solo para explicar orden, con controles y alternativa estática; presentación progresiva de interfaz sin bloquear contenido; animación vinculada al desplazamiento solo si aporta comprensión y sin scroll forzado. Usar Framer Motion existente únicamente cuando CSS no cubra el caso. Estos patrones futuros están especificados, no todos implementados en esta fase.

Los radios son nativos; las pestañas usan flechas, inicio y fin; el diálogo nativo permite Escape; los detalles usan controles nativos. Se incluyen foco visible, etiquetas, tamaños mínimos de botón y alternativa estática del diagrama. Falta auditoría completa de teclado, zoom, lector de pantalla, contraste de todos los estados y WCAG 2.2 AA. No se afirma conformidad completa.

## Archivos

- `design-lab/app/layout.tsx`, `design-lab/app/design-lab/page.tsx`: aplicación local y ruta.
- `design-lab/components/design-lab.tsx`: selector, muestras y componentes React.
- `design-lab/styles/lab.css`: tokens, tipografía, patrones y responsive aislados.
- `design-lab/tsconfig.json` y `design-lab/next-env.d.ts`: configuración y tipos del laboratorio; Next generó además `design-lab/AGENTS.md` y `design-lab/CLAUDE.md`.
- `eslint.config.mjs`: excluye únicamente la salida generada `design-lab/.next/**`, manteniendo análisis del código del laboratorio.
- `docs/redesign/captures/lab-desktop.jpg` y `lab-mobile.jpg`: capturas locales de la propuesta A.
- Este documento. La auditoría de fase 01 ya existía como archivo no confirmado antes de comenzar.

## Validación

`npm run lint` y `npm run typecheck`: correctos tras excluir el directorio generado del laboratorio. `npm run build` con Turbopack falló al abrir un puerto interno por `EPERM` del entorno; se ensayó `npm run build -- --webpack` sin modificar configuración. El build alternativo con webpack terminó correctamente y generó la exportación. `python3 scripts/audit-static.py` pasó sobre la nueva exportación: 40 páginas, cero errores. Se comprobó que `out/design-lab` no existe. El script SEO alternativo todavía espera 38, como se documentó en fase 01; no se modificaron sus controles.

En navegador local se comprobaron cambio de paleta y tipografía, cambio de pestaña y apertura/cierre del diálogo con Escape. Se inspeccionaron capturas de escritorio y móvil y se hizo un sondeo de ancho de documento (sin desbordamiento detectado, comprobados directamente los extremos de 320 y 1920 px); debe repetirse con inspección visual detallada, zoom y tecnologías de asistencia antes de una entrega de producción. Las capturas muestran una sola combinación y no sustituyen la comparación interactiva.

## Decisiones pendientes

Aplicar la paleta A y la combinación 03 en fases posteriores cuando se autoricen; validar imágenes y licencia, confirmar afirmaciones del SaaS, y acordar pruebas de accesibilidad y rendimiento antes de aplicar el sistema a páginas reales. No se ha rediseñado el sitio de producción ni iniciado la fase 03.
