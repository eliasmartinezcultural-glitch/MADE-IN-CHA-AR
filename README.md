# MADE IN CHÁÑAR

Vidriera cultural independiente dedicada exclusivamente a exponentes y expresiones culturales de San Patricio del Chañar, Neuquén.

## Criterio editorial

- Recepción abierta de propuestas.
- Revisión editorial antes de publicar.
- No se publican perfiles, eventos ni datos sin información verificada o autorización.
- Alcance territorial exclusivo: San Patricio del Chañar.
- No se duplican registros para mostrarlos en distintas secciones.

## Arquitectura actual

- `index.html`: estructura semántica y secciones públicas.
- `styles.css`: sistema visual responsive.
- `data.js`: fuente central de contenidos.
- `app.js`: búsqueda, filtros, renderizado y fichas.

## Modelo de contenido

### Exponente cultural
`id, name, discipline, category, short, description, image, video, contact, tags, status`

### Pizarrón cultural
`id, title, kind, label, description, date, dateLabel, venue, territory, expiresAt, status`

Los registros se cargan una sola vez en `data.js`. La portada, filtros y fichas consumen esos mismos datos.

## Publicación y recepción

La web es estática y funciona en GitHub Pages. No incluye cuentas, base de datos ni publicación automática desde formularios. Las propuestas se reciben por correo y se incorporan luego de la revisión editorial. Esta limitación evita costos recurrentes y publicaciones sin control.

## Próximas etapas

1. Validación visual y funcional en GitHub Pages.
2. Incorporar perfiles reales con material autorizado.
3. Incorporar eventos y novedades verificadas.
4. Mejorar la presentación audiovisual y el archivo cultural.
5. Evaluar un flujo editorial de carga más cómodo sin perder el control de publicación.