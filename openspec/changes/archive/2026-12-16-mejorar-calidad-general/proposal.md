# Proposal

## Why

El portafolio funciona, pero tiene fallas que un reclutador nota o sufre sin saber por qué:

- errores de ortografía en el primer párrafo que se lee
- el año 2024 en el pie de página
- el zoom bloqueado en el móvil
- un enlace que se ve vacío al compartirlo por LinkedIn o WhatsApp
- casi 2 MB de imágenes y recursos que bloquean la carga

Conviene corregirlo antes de traducir el sitio, para no llevar los errores a otro idioma.

## What Changes

**Correcciones**

- Dejar una sola función `seleccionar()` en `scripts.js`, sin índices fijos, y evitar que el evento `scroll` recalcule todas las secciones en cada píxel.

**Texto (sin reescribir contenido)**

- Corregir la ortografía de los textos de inicio, "Sobre mí" y el formulario, y arreglar la frase "me destaco profesionalmente desarrollo web".
- Quitar las comillas que envuelven los párrafos de inicio y "Sobre mí".
- Cambiar "TECNOLOGIAS" por "TECNOLOGÍAS" en el menú.
- Cambiar el pie a "© 2026".
- Mantener el enlace "Descargar CV" a Google Drive y borrar `assets/file/CV_JESUS_EDWIM_ADRADA_RUIZ.pdf`, que nada enlaza.

**Limpieza**

- Eliminar el bloque comentado "Mis servicios" y los enlaces ocultos a Facebook e Instagram, en el encabezado y en el pie.

**Accesibilidad**

- Permitir el zoom: quitar `user-scalable=no`.
- Agregar texto alternativo a la foto y nombre accesible a los enlaces que solo tienen ícono.
- Agregar etiquetas a los campos del formulario.
- Ordenar los títulos: un solo `h1` con el nombre de Edwin, un `h2` por sección y `<main>` alrededor de las secciones, sin cambiar el aspecto.

**Rendimiento**

- Convertir a WebP la imagen de fondo de Experiencia (Pngtree, 1.2 MB) y `foto.jpg` (568 KB), con un objetivo de menos de 150 KB cada una.
- Cargar la fuente Montserrat con `<link>` y `preconnect`, en lugar de `@import` dentro del CSS.
- Cargar `scripts.js` con `defer`.
- **BREAKING (dependencia)**: quitar Font Awesome del CDN y reemplazar sus íconos por SVG en línea.

**Vista al compartir**

- Nuevo `<title>`, `meta description` y etiquetas Open Graph con la foto de Edwin.

**Formulario**

- Agregar el campo honeypot `_honey` de FormSubmit contra el spam. El captcha sigue desactivado.

Fuera de alcance:

- reescribir los textos de inicio y "Sobre mí"
- rehacer la sección de stack o cambiar sus logos
- cambios de diseño visual
- traducción a otros idiomas (cambio aparte)

## Capabilities

### New Capabilities

- `accesibilidad`: el sitio se puede usar con zoom, con lector de pantalla y con teclado. Cubre el zoom permitido, los textos alternativos, los nombres accesibles de los enlaces con íconos y la estructura de títulos y regiones.
- `vista-al-compartir`: cómo se presenta el sitio fuera de sí mismo: título de pestaña, descripción para buscadores y vista previa (Open Graph) al compartir el enlace.
- `formulario-contacto`: el formulario de contacto: campos con etiqueta, validación de obligatorios, protección contra spam y regreso al portafolio tras enviar.

### Modified Capabilities
<!-- Ninguna. Las galerías de proyectos no cambian. -->

## Impact

- `index.html`: `<head>` (viewport, title, meta, Open Graph, fuente, defer, sin Font Awesome); estructura de títulos y `<main>`; íconos SVG; textos; formulario; pie; se eliminan el bloque comentado y los enlaces ocultos.
- `assets/css/styles.css`: sin `@import`; selectores de títulos adaptados a la nueva jerarquía, con el mismo aspecto; tamaño y color de los SVG; ruta de la imagen de fondo en WebP.
- `assets/js/scripts.js`: `seleccionar()` única y genérica; manejo de `scroll` más liviano.
- `assets/img/`: nuevos `.webp` para el fondo de Experiencia y la foto; se retiran el JPG de Pngtree y `foto.jpg`.
- `assets/file/`: se borra el PDF del CV.
- Coordinación con `agregar-proyecto-cuadre`: si este cambio se aplica primero, el ícono de GitHub del botón "Ver código" de Cuadre debe usar el SVG en línea, no la clase de Font Awesome.
- No hay dependencias nuevas, y se elimina una (Font Awesome).
