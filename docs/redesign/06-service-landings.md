# Fase 06 — Estado de páginas de servicio

## Implementado

Las ocho rutas existentes y sus equivalentes en inglés tienen una nueva cabecera comercial con título específico, CTA a contacto y una ilustración conceptual interactiva. Se conservaron metadatos, datos estructurados, demostraciones, FAQ y bloques de contenido previos. La página de software incorpora una línea de tiempo del proceso. La simulación de IA se activa mediante un botón y la preferencia de movimiento reducido presenta el estado final sin animación.

El modelo tipado está en `src/lib/service-landing.ts`; `src/components/service-landing` contiene la cabecera, los controles y las ilustraciones. Los estilos se aíslan en `src/styles/service-landing.module.css` y `src/styles/service-art.module.css`. El generador i18n produce las versiones inglesas; no se editaron archivos generados manualmente.

## Trabajo pendiente para cumplir la fase íntegra

Esta implementación es una **base parcial**, no una reconstrucción integral de las ocho páginas: los cuerpos previos permanecen y las cabeceras comparten la misma estructura y controles con variaciones gráficas. Faltan composiciones editoriales y narrativas independientes por página, diagramas con explicaciones contextuales de cada componente, simulaciones más específicas y revisión exhaustiva de cada una de las subfases 06A–06D. Debe prestarse especial atención a la demostración de productividad con datos sintéticos, el plano de seguridad, los escenarios de red, el ciclo de soporte y el flujo de marketing. No se han confirmado capacidades adicionales ni se deben presentar las ilustraciones como producto real.

El contenido anterior incluye precios, casos y métricas cuya documentación de respaldo no se pudo verificar en fase 01. Se conserva para evitar retirar funcionalidad o contenido sin revisión comercial; debe verificarse antes de publicación.

## Comprobaciones

Se visitaron las ocho rutas en inglés y se confirmó un H1 específico para cada una; se probaron el selector y la acción de simulación de IA, y el ancho del hero de productividad a 320px. Pasaron lint, typecheck, compilación con webpack y auditoría estática: 40 páginas, cero errores. No se ejecutó una auditoría integral de las seis dimensiones solicitadas para las 16 variantes, lectores de pantalla, contraste WCAG 2.2 AA ni rendimiento. No hubo despliegue.

La solicitud adjunta termina abruptamente después del primer elemento de 06D; se han tomado las ocho rutas del listado completo anterior como alcance. Capturas de referencia: `captures/06-software-desktop.jpg`, `captures/06-ai-desktop.jpg`, `captures/06-ai-mobile.jpg`.
