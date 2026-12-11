# DataLink Tech Corp — uso de marca

## Identidad

Marca: DataLink Tech Corp. Dominio: datalinkcorporation.com. Eslogan: «Ideas conectadas a tu crecimiento». La instrucción de fase 03 actualiza la elección previa: **Graphite & Cobalt** y tipografía **03 Técnica**. La tipografía de interfaz utiliza fuentes del sistema y una monoespaciada para datos; el logotipo conserva su propia tipografía dibujada y colores.

El archivo fuente disponible en el repositorio es `public/datalink-logo.png` (2172 × 724 RGBA). Se ha conservado sin cambios. Contiene un símbolo gráfico ® junto a la marca: se preserva en las versiones que incluyen el nombre. Su presencia no prueba que exista un registro legal vigente ni acredita jurisdicción o titularidad. Antes de publicar estas variantes, la empresa debe verificar el registro y el uso del símbolo. No se ha desplegado esta fase.

## Recursos preparados

Todos son derivados raster del archivo original, sin vectorización, recoloración ni deformación. `public/brand/favicon.svg` existía previamente, pero no se ha identificado como vector original autorizado y no se usa como fuente.

- `public/brand/approved-source/logo-completo.png`: original con márgenes transparentes exteriores recortados; incluye eslogan y ®.
- `public/brand/approved-source/logo-horizontal.png`: arte original sin la línea inferior del eslogan, manteniendo la geometría y ®. El isotipo conserva su altura original; el área del eslogan a la derecha se ha vuelto transparente.
- `public/brand/approved-source/isotipo.png`: recorte del símbolo original, transparencia intacta.
- `public/brand/approved-source/favicon-512.png`: isotipo con espacio de seguridad blanco, escalado proporcionalmente. Propuesta preparada; los iconos de producción existentes no se han sustituido.
- Fondos oscuros: usar `surface="dark"` de `BrandLogo`, que coloca el arte original sobre una superficie blanca. No se ha generado una reinterpretación blanca del logotipo.

El componente `src/components/brand-logo.tsx` admite `variant="horizontal"`, `"complete"` y `"compact"`, además de `surface="light" | "dark"`; enlaza al inicio con nombre accesible. En inglés, el generador i18n crea la contraparte y adapta la ruta. El header utiliza horizontal; por debajo de 360px muestra el isotipo para preservar el espacio de navegación. El footer utiliza el componente compartido sobre fondo claro.

## Reglas de presentación

- Mostrar siempre sobre blanco o una placa blanca en fondos oscuros. No cambiar, trazar, recomponer, estirar ni aplicar filtros, sombras o brillos al arte.
- El header usa 190px de ancho de imagen, 170px entre 360 y 480px, y símbolo de 44px por debajo de 360px. La altura es automática. Estos tamaños son iniciales y deben verificarse sobre dispositivos reales.
- Se incluyen 8px mínimos de espacio interior alrededor de la marca en el componente; ampliar este margen cuando haya espacio y mantenerlo libre de otros elementos. El tamaño pequeño del símbolo ® en pantallas requiere una revisión de legibilidad al seleccionar tamaños finales.
- Para uso compacto sin denominación visible, conservar el nombre accesible en el enlace. No usar el isotipo como único identificador en contextos donde sea necesario identificar visualmente a una empresa desconocida.
- La variante completa es adecuada donde el eslogan pueda leerse; no reducirla hasta que el eslogan sea ilegible. El diseño de imagen de origen incluye gradaciones propias, que deben conservarse.

## Color y accesibilidad

Graphite & Cobalt conserva el cobalto de acción `#2458E5` (blanco sobre cobalto, contraste aproximado 5,83:1). El logo contiene azul profundo, azules brillantes y cian; el muestreo de píxeles muestra zonas aproximadamente cian `#00D0F0`. Se propone como `--brand-link-cyan` complementario en el laboratorio para líneas y diagramas, no como color principal de acción ni como texto pequeño sobre blanco. Comprobar el contraste y no comunicar significado exclusivamente mediante color. Los degradados existentes dentro del logo son parte del original, no una pauta para fondos o botones.

## Verificación antes de publicación

Revisar la fidelidad de los recortes y la legibilidad en escritorio/móvil, confirmar que este PNG es la fuente oficial proporcionada y verificar el estado y uso del símbolo ® con el responsable de la marca. Se preparó favicon, pero no se alteraron las referencias de producción. El SVG auténtico o una variante negativa autorizada, si existen, pueden reemplazar estas soluciones en una fase posterior.
