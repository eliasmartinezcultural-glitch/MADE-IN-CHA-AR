# MADE IN CHÁÑAR — versión 1.5

Vidriera cultural independiente dedicada exclusivamente a exponentes, obras y expresiones culturales de San Patricio del Chañar, Neuquén.

## Dirección del producto

La portada pública ofrece un pantallazo breve de las expresiones culturales locales. La profundidad editorial vive dentro de cada perfil: una ventana amplia, visual y adaptable que permite conocer a cada artista, leer su presentación, recorrer imágenes, descubrir obras, reproducir videos compatibles y acceder a sus enlaces públicos.

La experiencia debe reconocer a cada artista con cuidado y respeto. No se inventan trayectorias, disciplinas, obras, fechas, fotografías, contactos ni actividad actual. Los datos se publican cuando tienen respaldo documental o confirmación/autorización de la persona o agrupación.

## Estado de versión

- **v1.1.1**: base estructural histórica conservada en `stable/v1.1.1`.
- **v1.3**: portada breve multidispositivo, puertas por disciplina, directorio y agenda.
- **v1.4**: perfiles editoriales ampliados, ventana de lectura de gran formato, galería visual, obras, video y enlaces sociales opcionales.
- **v1.5**: capa de diseño editorial, criterios visibles del proyecto, mejoras de accesibilidad y corrección del inicio de la aplicación cuando la agenda no incluye filtros.

La rama de trabajo es `main`. La rama `stable/v1.1.1` se conserva sin modificaciones.

## Arquitectura

- `index.html`: portada, navegación y contenedor de la ventana de perfiles.
- `styles.css`: identidad visual, tarjetas, perfiles amplios y adaptación responsive.
- `editorial.css`: refinamiento visual de portada, principios editoriales, tarjetas y detalles responsive.
- `data.js`: fuente central de contenidos y metadatos editoriales.
- `app.js`: búsqueda, filtros, fichas, validación de enlaces, galería y reproducción de videos compatibles.

## Modelo ampliado de perfil cultural

Campos base:
`id, name, discipline, category, short, description, image, source, tags, status`

Campos multimedia/editoriales opcionales:
- `gallery`: arreglo de objetos `{ image, title, caption }` para fotografías y registros visuales.
- `works`: arreglo de objetos `{ title, description, image, link }` para obras, proyectos o producciones.
- `video` o `featuredVideo`: enlace público de YouTube. Se incrusta únicamente cuando se reconoce un identificador válido; otros enlaces se ofrecen como salida externa.
- `socials`: arreglo de objetos `{ platform, label, url }`.
- `contact`: enlace público de contacto.
- `source`: fuente documental o referencia de verificación.

Los campos opcionales pueden omitirse. La interfaz no muestra secciones vacías ni crea material ficticio para completar espacio. Una imagen de portada puede reutilizarse como imagen principal, pero las fotografías adicionales deben corresponder realmente al artista y contar con autorización o permiso de uso.

## Estructura de cada ventana

1. **Portada visual**: fotografía principal, nombre, disciplina y presentación breve.
2. **Presentación**: texto editorial completo, claro y respetuoso.
3. **Obra y registro visual**: galería con pies de foto.
4. **Producciones**: obras, proyectos y enlaces.
5. **En movimiento**: video embebido cuando sea técnicamente compatible.
6. **Enlaces**: redes y contacto público verificado.
7. **Referencia**: fuente documental cuando corresponda.

El orden se adapta al material disponible. Las secciones sin contenido no aparecen.

## Criterio editorial

- Recepción abierta de propuestas.
- Revisión editorial antes de publicar.
- Alcance territorial exclusivo: San Patricio del Chañar.
- No se duplican registros para mostrarlos en distintas secciones.
- Los registros con estado `draft` no se muestran al público.
- Las referencias históricas se identifican como archivo; no prueban actividad actual.
- Para publicar fotografías, videos y materiales de terceros se requiere autorización o una base legítima de uso.
- Las biografías deben distinguir hechos confirmados, testimonios aportados y referencias de archivo.

## Modelo del pizarrón cultural

`id, title, kind, label, description, date, dateLabel, venue, territory, expiresAt, link, status`

Tipos admitidos: `evento`, `taller`, `novedad`, `convocatoria`. El campo `territory` debe ser exactamente `San Patricio del Chañar`.

## Reglas técnicas

- Sitio estático, sin cuentas ni backend.
- Compatible con GitHub Pages.
- Sin servicios pagos ni dependencias de ejecución externas.
- La búsqueda ignora diferencias de mayúsculas y acentos.
- Los enlaces externos aceptan únicamente HTTP/HTTPS.
- Los videos embebidos se limitan a URLs reconocidas de YouTube y usan el dominio de privacidad mejorada.
- Diseño adaptable a escritorio, tabletas y móviles.
- Respeta la preferencia del sistema por movimiento reducido.
- Renderizado de texto con escape HTML para reducir riesgos de inyección.

## Recepción y publicación

Las propuestas se reciben por el canal público de Instagram de Ocarina Producciones. El equipo editorial verifica la información, solicita autorización para el uso de materiales cuando corresponda y carga el registro con estado `published`. La web no publica automáticamente envíos de terceros.

## Auditoría técnica v1.5

- El filtro opcional de agenda se inicializa solo cuando existe su contenedor; su ausencia ya no interrumpe el arranque del directorio.
- La portada comunica cuatro principios editoriales: identidad, memoria, personas y territorio.
- Se amplió la jerarquía visual sin sumar dependencias de ejecución ni servicios pagos.
- Se mantienen las reglas de publicación: ninguna imagen, biografía, obra, fecha o contacto se completa con material inventado.

## Próxima etapa editorial

La prioridad es completar los perfiles uno por uno con entrevistas o respuestas de los propios protagonistas, fotografías autorizadas, obras, videos, redes y datos de contacto confirmados. No conviene llenar el sitio de texto genérico: una ficha extensa debe tener información real, voz propia y material visual pertinente.
