# Fase 13A — Auditoría y preparación para lanzamiento

## Dictamen y alcance

El sitio no puede declararse listo para producción: hay casos y testimonios sin documentación de respaldo y autorización en el repositorio, recepción comercial sin confirmar, documentación legal pendiente, avisos de dependencias y pruebas incompletas. La ausencia de evidencia no demuestra que las afirmaciones sean falsas. Esta auditoría combina inspección de fuentes, documentación, compilación y muestras en navegador; no es una auditoría exhaustiva de seguridad, accesibilidad ni legal.

El propietario solicitó durante la auditoría sustituir el gráfico principal. Se modificó el hero existente para mostrar un ecosistema simétrico en torno a la empresa, sin cambiar rutas ni integrar proveedores. Este cambio explícito es una excepción al alcance inicialmente limitado a auditoría de 13A. Las capturas anteriores de auditoría muestran el hero previo; `screenshots/hero-ecosistema-desktop.png` y `screenshots/hero-ecosistema-mobile.png` muestran el nuevo. No se han corregido los restantes hallazgos.

## Estado de las fases

| Fase | Estado | Evidencia y pendientes |
|---|---|---|
| 01 | Implementada parcialmente | Auditoría y propuesta documentadas; faltan validaciones externas. |
| 02 | Implementada parcialmente | Tokens y laboratorio; aplicación visual no uniforme en todas las páginas. |
| 03 | Implementada parcialmente | Logo y header integrados; revisar legalmente símbolo ® y variantes. |
| 04 | Implementada; nueva revisión solicitada | Hero C fue seleccionado; gráfico sustituido por instrucción posterior del propietario. |
| 05 | Implementada parcialmente | Presentación de servicios en portada; no se ha hecho prueba integral de usuarios. |
| 06 | Parcial | Cabeceras rediseñadas; cuerpos de las páginas y gráficos especializados aún pendientes, según `06-service-landings.md`. |
| 07 | Parcial y bloqueada por evidencia | 07A conceptual; producto real, módulos y disponibilidad requieren confirmación; 07B–D pendientes. |
| 08 | Parcial | Portada e introducción de restaurantes; otras industrias y verificaciones pendientes. |
| 09 | Propuesta pendiente de aprobación | Modelo y visual en laboratorio; sin portafolio público verificado. Casos existentes necesitan respaldo y permiso. |
| 10 | Propuesta y dependencias externas | 10A documentada; formulario avanzado y recepción verificada no implementados. |
| 11 | Parcial | Nosotros rediseñado; footer/contacto y documentación legal de 11B–D pendientes. |
| 12 | Pendiente de elección | Tres propuestas aisladas; aún no hay selección para aplicarlas al sitio. |
| 13 | 13A en curso | Auditoría y hallazgos registrados; 13B–F y autorización de lanzamiento pendientes. |

## Hallazgos priorizados

| ID | Prioridad | Ubicación y reproducción | Impacto / solución propuesta | Estado |
|---|---|---|---|---|
| F01 | P1 | Portada, `src/components/case-studies.tsx:128`, y testimonios en `src/lib/content.ts`: se presentan casos, clientes y métricas; auditoría de fase 09 no encontró soporte documental ni permisos. | Riesgo reputacional y comercial. Solicitar fuentes y autorización o retirar antes de publicar. Esfuerzo medio. | Abierto; no se determinó falsedad. |
| F02 | P1 | `src/components/contact-form.tsx:53`: formulario válido abre `mailto:`; `src/i18n/integrations.ts:2` define Formspree sin uso en formulario. | No hay recepción confirmada ni captación directa. Aprobar proveedor y probar de extremo a extremo en entorno autorizado. Esfuerzo medio. | Abierto. |
| F03 | P1 | `npm audit` consultado en auditoría previa: 16 paquetes informados (2 críticos, 6 altos, 8 moderados); `--omit=dev`: 4 (1 crítico, 2 altos, 1 moderado). Next 16.3.5 y sharp 0.35.4 afectados; cross-spawn crítico es dependencia de ESLint y el aviso específico afecta Windows. | Revisar avisos y actualizar con pruebas en 13D. Modo estático `output: export` e imágenes `unoptimized` reducen aplicabilidad de escenarios de servidor, pero no se ha validado configuración real de hosting ni todos los vectores. No se afirma explotación. Referencias: [Next ImageResponse](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j), [Next optimización SVG](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [cross-spawn](https://github.com/advisories/GHSA-ghv9-86vm-4v8m). | Abierto; resultados sujetos a cambios del registro. |
| F04 | P1 | No hay páginas legales corporativas ni documentos SaaS aprobados identificados; preferencias actuales cubren estadísticas. | Revisar obligaciones y documentación con asesoría; no publicar borradores como definitivos. Esfuerzo medio–alto. | Pendiente de 11C/D. |
| F05 | P1 | `src/lib/platform-modules.ts` describe módulos sin acceso a producto verificado. | Validar disponibilidad y alcance con responsable; no presentar capacidades no confirmadas como operativas. | Bloqueado por evidencia externa. |
| F06 | P2 | `/en/contacto/`: enviar formulario vacío muestra mensajes en español; cadenas en `src/components/contact-form.tsx:12`. | Traducir mensajes en fuente/diccionario y probar con errores. Esfuerzo bajo. | Reproducido; abierto. |
| F07 | P2 | Portada a 320 px: medición anterior mostró 328 px de ancho desplazable. | Se ha sustituido el gráfico y aplicado `min-width:0`; nueva lectura 320/320 para el estado probado. | Corregido en cambio visual solicitado; falta regresión completa. |
| F08 | P2 | `src/lib/seo.ts` usa un eslogan distinto del aprobado en el schema; hay referencias corporativas pendientes de verificación. | Unificar identidad tras validar información y revisar datos estructurados. | Abierto. |
| F09 | P2 | `src/styles/editorial.css` y componentes de movimiento conservan animaciones y estilos históricos. | Auditar ciclos, pausa y duplicación; no eliminar sin revisar uso. | Pendiente. |
| F10 | P2 | Build predeterminado con Turbopack quedó detenido en compilación en el entorno de auditoría y se interrumpió. | Investigar entorno y reproducir en CI; webpack sí genera exportación. | Abierto; no atribuir una causa sin diagnóstico. |

No se identificó un P0 confirmado en las pruebas limitadas; esto no significa que no exista. No se hicieron pruebas intrusivas ni se examinaron cuentas o infraestructura privada.

## UX, accesibilidad y responsive

La página principal distingue servicios y plataforma y ofrece contacto, pero el gráfico anterior se consideró visualmente inadecuado por el propietario; se cambió durante esta tarea. La comprensión en cinco segundos no se ha probado con usuarios. El formulario requiere una aplicación de correo y un paso manual; no se validaron reservas o mensajes reales. En navegador se probaron las anchuras 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 y 2560 en seis rutas representativas; solo se detectó desbordamiento en inicio a 320 antes del ajuste, verificado nuevamente después del cambio. No se revisaron todas las páginas y estados a todas las anchuras.

Se comprobó la selección del hero y el formulario vacío; las pruebas no sustituyen una auditoría WCAG 2.2 AA. Pendientes: lectores de pantalla, zoom, contraste completo, movimiento reducido, Safari, Firefox, Edge y dispositivos móviles reales. No hubo pruebas con usuarios ni se declara cumplimiento legal o accesibilidad integral.

## Rendimiento

En fase 12 se midió una vez la portada del servidor de desarrollo local con Lighthouse móvil: rendimiento 73, LCP 8,2 s, FCP 1,1 s, TBT 110 ms y CLS 0. Es una referencia histórica de desarrollo, anterior al gráfico nuevo; no representa producción ni datos de usuarios, y TBT no es INP. Repetir varias mediciones en exportación y Preview bajo condiciones comparables; no se verificaron objetivos de Core Web Vitals, ni rendimiento tras el cambio.

## Rutas, SEO e i18n

La compilación webpack produjo 44 páginas estáticas incluyendo utilidades/errores; `audit-static.py` identifica 40 páginas de contenido, correspondientes a 20 rutas ES y 20 EN. Dos directorios de error (`404/`, `_not-found/`) no son páginas de contenido indexables; robots y sitemap son artefactos adicionales. Las rutas españolas son `/`, `/contacto/`, `/diseno-web/`, `/guias/` y tres guías, `/ia-y-automatizacion/`, `/industrias/` y sus rutas restaurante/warehouse, `/marketing-digital/`, `/medicion-de-productividad/`, `/nosotros/`, `/plataforma/`, `/redes-e-infraestructura/`, `/seguridad-y-control/`, `/software-a-medida/`, `/soluciones/` y `/soporte-it/`; las rutas EN tienen prefijo `/en/`. El audit estático reportó cero errores en la compilación reciente. Esto no verifica posición, calidad semántica, respuestas externas, páginas huérfanas ni datos reales. No hay rutas públicas de portafolio o documentos legales ni se incorporó el laboratorio al sitemap.

Las rutas y navegación bilingüe existen, pero F06 demuestra que la traducción no es completa. SEO local requiere validar área de servicio, contacto y perfil; no se verificaron términos de búsqueda, volúmenes ni titularidad de perfiles. El SEO de SaaS depende de funciones verificadas. La configuración JSON-LD debe revisarse contra el contenido y la información autorizada.

## Seguridad, privacidad e integraciones

Se revisaron patrones básicos en el código; la búsqueda limitada de nombres de secretos y extensiones sensibles no detectó coincidencias, pero no es un escaneo exhaustivo de historial, archivos ignorados o secretos ofuscados. No se inspeccionaron valores privados ni configuración remota. `npm audit` debe repetirse antes del lanzamiento. No se ejecutó `npm audit fix`.

GA4 está configurado para cargar tras consentimiento de estadísticas; eventos descritos en `docs/redesign/10-conversion-and-leads.md`. No se identificaron Pixel o GTM como contenedores en fuentes examinadas; no se descarta inyección externa. UTM y CRM no están integrados de forma verificable. Formspree está configurado como posibilidad, no conectado al formulario; agenda y WhatsApp tienen enlaces, pero no se verificó la recepción o reserva. No se enviaron comunicaciones de prueba. Revisar CSP en reporte, HSTS, cabeceras, redirects, DNS, HTTPS, caché, CORS y variables en Preview/Vercel antes de producción: no se inspeccionó su configuración remota.

Dependencias directas: Next, React, React DOM, Framer Motion, Lucide, React Hook Form, Zod, resolvers y fuentes locales; herramientas incluyen TypeScript, ESLint, Tailwind/PostCSS, Prettier y Lighthouse. No se instalaron dependencias. No se evaluó el SaaS ni su backend.

## Plan y checklist de lanzamiento

1. Validar o retirar casos, métricas y testimonios; confirmar oferta y marca.
2. Autorizar y comprobar un canal de recepción real, agenda y recorridos comerciales con datos sintéticos y destinatarios de prueba autorizados.
3. Revisar avisos de dependencias, configuración de hosting y políticas de privacidad con responsables competentes.
4. Corregir inglés del formulario, revisar composición y ejecutar pruebas de regresión responsive y accesibilidad.
5. Medir en Preview varias veces, validar SEO/ES/EN y revisar rutas y recursos reales.
6. Documentar versión desplegada, variables, comprobación posterior y procedimiento de rollback en Vercel; solicitar aprobación del propietario antes de publicar. No se ha verificado el procedimiento de rollback ni desplegado.

## Comprobaciones ejecutadas

`npm run lint` y `npm run typecheck` pasaron; `npm run build -- --webpack` terminó correctamente y `python3 scripts/audit-static.py` informó 40 páginas y cero errores. `npm run build` con Turbopack quedó detenido en una ejecución previa y se interrumpió. La verificación estática no equivale a prueba integral de enlaces externos o conformidad. Capturas de muestra en `screenshots/13a-*`; las capturas nuevas del hero están indicadas arriba. No se han realizado pruebas de recepción, conversiones reales, ejecución de campañas o cambios de DNS.
