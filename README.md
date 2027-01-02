# MADE IN CHÁÑAR — versión 1.2 EN DESARROLLO

Vidriera cultural independiente dedicada exclusivamente a exponentes y expresiones culturales de San Patricio del Chañar, Neuquén.

## Estado de versión

**Base estructural y responsive: v1.1.1 congelada en `stable/v1.1.1`.**\n\n**v1.2 — desarrollo de identidad artística y ampliación editorial del directorio cultural.**

Esta versión fija la arquitectura, el sistema visual y los comportamientos básicos. Las próximas incorporaciones de artistas, eventos, imágenes y novedades son actualizaciones de contenido y no requieren alterar la estructura estable.

## Criterio editorial

- Recepción abierta de propuestas.
- Revisión editorial antes de publicar.
- No se publican perfiles, eventos ni datos sin información verificada o autorización.
- Alcance territorial exclusivo: San Patricio del Chañar.
- No se duplican registros para mostrarlos en distintas secciones.
- Los registros con estado `draft` no se muestran al público; sólo se muestran registros `published`.

## Arquitectura

- `index.html`: estructura semántica y secciones públicas.
- `styles.css`: identidad visual, componentes y reglas responsive.
- `data.js`: fuente central y única de contenidos.
- `app.js`: validación básica, búsqueda, filtros, fichas y renderizado.

## Modelo de contenido

### Exponente cultural
`id, name, discipline, category, short, description, image, video, contact, source, tags, status`

Categorías admitidas: `musica`, `danza`, `artes-visuales`, `letras`, `escenicas`, `otras`.

### Pizarrón cultural
`id, title, kind, label, description, date, dateLabel, venue, territory, expiresAt, link, status`

Tipos admitidos: `evento`, `taller`, `novedad`, `convocatoria`. El campo `territory` debe ser exactamente `San Patricio del Chañar`.

## Reglas técnicas

- Sitio estático, sin cuentas ni backend.
- Compatible con GitHub Pages.
- Sin servicios pagos ni dependencias de ejecución externas.
- Los registros se cargan una sola vez en `data.js`.
- La búsqueda ignora diferencias de mayúsculas y acentos.
- Los enlaces externos aceptan únicamente HTTP/HTTPS.
- Diseño adaptable a escritorio, tabletas y móviles.
- Respeta la preferencia del sistema por movimiento reducido.

## Recepción y publicación

Las propuestas se reciben por el canal público de Instagram de Ocarina Producciones. El equipo editorial verifica la información, solicita autorización para el uso de materiales cuando corresponda y carga el registro con estado `published`. La web no publica automáticamente envíos de terceros.

## Fuentes y archivo editorial\n\nLos perfiles iniciales se basan en referencias públicas enlazadas en cada ficha. Las fuentes documentan hechos y participaciones en fechas concretas; no implican que el proyecto siga activo ni que sus integrantes o contactos estén actualizados. Las fichas sin contacto directo se mantienen sin datos de contacto inventados.\n\n## Bloqueo de la versión

La rama `stable/v1.1.1` conserva la línea base estructural y responsive. La rama principal avanza en identidad artística y contenidos con identificador público `v1.2 · DISEÑO + CONTENIDOS`. Para introducir cambios estructurales posteriores se debe crear una nueva versión (1.2 o superior), probarla y recién entonces reemplazar la estable.