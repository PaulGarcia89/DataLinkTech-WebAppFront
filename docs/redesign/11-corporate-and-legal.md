# Fase 11A — Identidad institucional

## Alcance

Rediseño de `/nosotros/` y su equivalente generado `/en/nosotros/`, sin crear rutas públicas nuevas. La composición presenta posicionamiento, disciplinas, una perspectiva de proceso y acceso a las soluciones existentes. El diagrama es conceptual y no representa instalaciones o certificaciones. Las subfases de footer, contacto, documentación legal y SaaS no se han iniciado.

## Auditoría de identidad y matriz

| Información | Estado | Evidencia y tratamiento |
|---|---|---|
| Marca DataLink Tech Corp, dominio y eslogan «Ideas conectadas a tu crecimiento» | Aprobados por el propietario para la identidad | Instrucciones de fase 03 y `docs/redesign/brand-guidelines.md`. El dominio canónico configurado usa `www.datalinkcorporation.com`. |
| Logo corporativo original | Fuente indicada como oficial por el propietario | `public/datalink-logo.png` y variantes documentadas en `brand-guidelines.md`. No se modificó el logo; el header existente lo presenta. El símbolo ® presente en el archivo requiere verificación de derecho de uso y registro antes de publicar variantes; su presencia no demuestra registro vigente. |
| Nombre legal, registro empresarial y titularidad de marca | Pendientes de confirmar | La denominación comercial del encargo no acredita por sí sola razón social, registro o jurisdicción. Solicitar documentos oficiales. |
| Contacto | Configurado, pendiente de comprobación operativa | Correo, teléfono y WhatsApp en `src/lib/content.ts`; no se han enviado mensajes ni verificado titularidad o disponibilidad de las cuentas. El formulario actual usa correo manual, según fase 10A. |
| Ubicación y modalidad de atención | Pendientes de confirmar | El sitio existente menciona Miami y Florida y atención remota/presencial, pero no se ha corroborado domicilio ni modalidad. La nueva composición no agrega domicilio ni promesa de disponibilidad. |
| Redes sociales | No verificadas | El footer existente enlaza un perfil de Google desde `src/i18n/business-profile.ts`; no se ha probado titularidad. No se incorporan nuevas redes. |
| Historia, personal, formación, credenciales y certificaciones | Pendientes de verificación y autorización | Existen referencias personales y profesionales en páginas anteriores; no se localizaron soportes suficientes para nuevas afirmaciones. No se agregan nombres, fechas ni credenciales. |
| Servicios | Catálogo publicado en el repositorio; alcance específico pendiente de confirmación | Software, IA y automatización, redes, seguridad y soporte tienen rutas existentes; el ecosistema los presenta como áreas de oferta, no como prueba de proyectos, resultados o certificaciones. |
| SaaS | Producto indicado por el propietario; detalles no verificados | La fase 07A no tuvo acceso al producto ni a documentación técnica. Se enlaza la página existente sin describir funciones como verificadas. |
| Documentación legal | Sin páginas legales públicas identificadas en auditoría previa | La evaluación y borradores corresponden a 11C/11D; no se crean rutas, textos legales ni afirmaciones de cumplimiento en 11A. |
| SEO institucional | Configurado, sujeto a revisión editorial | `src/lib/seo.ts` usa `Organization` y contacto centralizado. Su `slogan` y `brand.claim` histórico difieren del eslogan aprobado; se registra para corrección coordinada, sin modificar componentes globales en 11A. No se incorpora `LocalBusiness` ni dirección. |

La verificación se limita a instrucciones y archivos del repositorio; no es comprobación de registros públicos, cuentas, enlaces externos, historial ni titularidad jurídica. La nueva página reduce afirmaciones previas sobre ubicación, formación y atención que no cuentan con respaldo documental en esta revisión.

## Propuesta de posicionamiento

DataLink se presenta como una empresa que reúne software, inteligencia e infraestructura para abordar necesidades tecnológicas de empresas. Las cinco áreas seleccionables vinculan descripciones generales con servicios existentes y aplicaciones empresariales posibles; no se atribuyen resultados cuantificados, alianzas, proyectos o credenciales.

## Misión, visión y principios propuestos — pendientes de aprobación

Estas formulaciones son material de trabajo y **no se presentan como declaraciones institucionales aprobadas** en la página:

- **Misión propuesta:** conectar conocimientos y herramientas tecnológicas para ayudar a las empresas a abordar necesidades concretas con claridad.
- **Visión propuesta:** desarrollar una práctica tecnológica que integre software, información e infraestructura en soluciones comprensibles y sostenibles para sus clientes.
- **Principios propuestos:** entender antes de diseñar; comunicar con claridad; cuidar la seguridad según el alcance; considerar la experiencia de las personas; validar las soluciones; y acompañar la mejora continua.

Solicitar al propietario confirmar o corregir estas formulaciones y aportar pruebas para cualquier declaración de trayectoria o capacidad específica antes de incorporarlas como compromisos institucionales.

## Implementación

- `src/app/(es)/nosotros/page.tsx`: nueva composición de la ruta existente, metadatos y `AboutPage` conservados; no altera header o footer compartidos.
- `src/components/corporate/engineering-ecosystem.tsx`: componente cliente con botones nativos, estado seleccionado, panel descriptivo y enlace relacionado. Framer Motion respeta movimiento reducido; el SVG es decorativo y la información también está en texto.
- `src/styles/corporate-about.module.css`: estilos propios responsive con Graphite & Cobalt y tipografía de sistema/monoespaciada.
- `src/i18n/en.json`: traducciones fuente; el generador produce inglés y enlaces equivalentes. No se editan archivos generados.
- Capturas en `docs/redesign/screenshots/11a-*`: comparación de escritorio y móvil antes y después.

## Validación y pendientes

Pasaron `npm run lint`, `npm run typecheck` y `npm run build -- --webpack`; `python3 scripts/audit-static.py` reportó 40 páginas y cero errores. La compilación predeterminada con Turbopack quedó detenida durante la creación de la compilación y se interrumpió. Se revisaron las páginas ES/EN en navegador y se activó una disciplina con teclado; capturas antes y después en 1440 y 375 px. No se ha realizado una auditoría integral de accesibilidad con lector de pantalla, pruebas con usuarios, verificación legal de marca ni comprobación de canales externos. La confirmación de SEO estructurado y rutas se limita a las comprobaciones técnicas y no acredita exactitud jurídica o corporativa.
