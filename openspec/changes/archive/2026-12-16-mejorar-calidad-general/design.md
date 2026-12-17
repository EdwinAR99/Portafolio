# Design

## Context

Sitio estático de una sola página publicado en GitHub Pages (`https://edwinar99.github.io/Portafolio/`), sin build. El estado actual relevante:

- `<head>`: `viewport` con `user-scalable=no`; `scripts.js` sin `defer` antes del CSS de Font Awesome 6.2.1 (CDN); `<title>` "Edwin Adrada Developer"; sin `meta description` ni Open Graph. `styles.css` empieza con `@import` de Montserrat (pesos 200, 400, 600).
- Títulos: `h1` es el logo "&lt;/ED&gt;"; el saludo del inicio es `h2`; los títulos de sección son `h3.titulo-seccion`, excepto "Sobre mí", que es `p.titulo-seccion` seguido de un `h2` y un `h3`; las tarjetas de experiencia usan `h4` + `h5.empresa`, y las de proyectos, `h4`. No hay `<main>`.
- El botón del menú móvil es `<div id="icono-nav" onclick="responsiveMenu()">`: no se alcanza con teclado.
- Íconos en uso (sin contar el bloque comentado ni FB/IG): `bars`, `github`, `linkedin`, `calendar-days` (en cada entrada de experiencia), `arrow-up-right-from-square`, `images`, `xmark`, `chevron-left`, `chevron-right`.
- `scripts.js`: `seleccionar()` está definida dos veces y limpia `opciones[0..5]` a mano. El `scroll` recalcula `offsetTop`/`clientHeight` de todas las secciones en cada evento y llama a `seleccionar()`, que además cierra el menú móvil.
- Imágenes: fondo de `#experiencia` (`—Pngtree—…jpg`, 1.2 MB, en `styles.css`) y `foto.jpg` (568 KB, 3119×4160).

Motivación en `proposal.md`; requisitos en `specs/accesibilidad`, `specs/vista-al-compartir` y `specs/formulario-contacto`.

## Goals / Non-Goals

**Goals:**

- Que el aspecto visual no cambie: la nueva jerarquía de títulos y los SVG se ven igual que hoy.
- Quitar todo recurso externo que bloquee la carga, excepto la fuente, que pasa a cargarse sin bloquear.
- Dejar el `<head>` y la estructura listos para el cambio de idiomas, sin adelantarlo.

**Non-Goals:**

- Ajustes de contraste o de colores, aunque una auditoría los señale. Son decisiones de diseño visual.
- Enlace "Saltar al contenido". Con `<main>` y el menú corto, el recorrido ya es breve. Se puede agregar después.
- Sustituir FormSubmit o enviar el formulario con JavaScript.

## Decisions

### Jerarquía de títulos con el mismo aspecto

| Elemento | Hoy | Después |
| --- | --- | --- |
| Logo "&lt;/ED&gt;" | `h1` | `<span class="logo">` dentro del enlace (no es un título) |
| "Soy Edwin Adrada Ruiz, Ingeniero de Sistemas" | `h2` | `h1` |
| Título de cada sección | `h3.titulo-seccion` / `p.titulo-seccion` | `h2.titulo-seccion` |
| "Hola, soy Edwin Adrada Ruiz" | `h2` | `p.saludo` |
| "Ingeniero de Sistemas y Desarrollador de Software" | `h3` | `p.subtitulo` |
| Cargo en experiencia / nombre de proyecto | `h4` | `h3` |
| Empresa en experiencia | `h5.empresa` | `p.empresa` |

En el CSS, los selectores que hoy apuntan a etiquetas (`header h1`, `.presentacion h2`, `.sobremi h2`, `.timeline-content h4`, etc.) pasan a apuntar a clases, con los mismos valores. Así el cambio de etiqueta no altera el aspecto. `<main>` envuelve desde `#sobremi` hasta `#contacto`. El encabezado queda dentro de `#inicio`, como hoy, y el `<dialog>` del visor queda fuera de `<main>`.

- Alternativa descartada: dejar el logo como `h1` y mover el nombre a `h2`. El título principal de la página es el nombre de Edwin, no un logo.
- Coordinación: el cambio `agregar-proyecto-cuadre` maqueta su tarjeta con el título en `h4`. Si este cambio se aplica antes, la tarjeta de Cuadre debe usar `h3` y el ícono SVG de GitHub.

### Íconos: sprite SVG en línea

Al inicio de `<body>` va un único `<svg hidden>` con un `<symbol id="i-…">` por ícono, con los trazados de Font Awesome Free. Cada uso es `<svg class="icono" aria-hidden="true"><use href="#i-github"></use></svg>`. El CSS da a `.icono` `width: 1em; height: 1em; fill: currentColor`, así hereda tamaño y color como el `<i>` actual.

- Licencia: los íconos de Font Awesome Free son CC BY 4.0. El sprite lleva un comentario de atribución.
- Alternativa descartada: pegar el SVG completo en cada uso. Calendario y GitHub se repiten varias veces, y el sprite los define una sola vez.
- Alternativa descartada: otro set de íconos (Lucide, Heroicons). Cambiaría el aspecto, y el cambio no toca el diseño visual.

### Botón del menú y nombres accesibles

- `#icono-nav` pasa a `<button type="button" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="nav">`. `responsiveMenu()` actualiza `aria-expanded`, y el CSS quita los estilos de botón por defecto.
- Los enlaces de redes llevan `aria-label="GitHub"` y `aria-label="LinkedIn"`. Como abren otro sitio, llevan también `target="_blank" rel="noopener"`, como el resto de enlaces externos.
- Los íconos que acompañan a un texto ("Ver sitio", fechas) quedan con `aria-hidden="true"`.
- La foto: `alt="Foto de Edwin Adrada Ruiz"`.

### Navegación activa sin trabajo en cada píxel

- `seleccionar(link)` queda una sola vez: quita `seleccionado` de todos los `#links a` con un bucle y lo pone en el enlace recibido. No hay índices fijos.
- El cierre del menú móvil sale de `seleccionar()` y pasa a una función propia, que se llama solo al pulsar un enlace del menú. Así desplazarse por la página ya no cierra el menú.
- El `scroll` se agrupa con `requestAnimationFrame`, a lo sumo un cálculo por fotograma, y solo cambia el enlace activo cuando cambia la sección visible.
- Los `onclick` en línea se cambian por `addEventListener` dentro del `DOMContentLoaded` que ya existe. Con `defer`, el script se ejecuta cuando el HTML ya está listo, y `DOMContentLoaded` sigue funcionando.
- Alternativa: `IntersectionObserver`. Es más correcta, pero reescribe toda la lógica de detección; el ajuste con `requestAnimationFrame` resuelve el costo con un cambio mínimo.

### Carga de recursos

- La fuente sale del `@import` del CSS y pasa al `<head>`: `preconnect` a `fonts.googleapis.com` y a `fonts.gstatic.com` (con `crossorigin`), más un `<link rel="stylesheet">` con los mismos pesos y `display=swap`.
- `<script src="./assets/js/scripts.js?v=…" defer>`.
- Se actualiza el `?v=` de CSS y JS para invalidar la caché.

### Imágenes

| Archivo | Destino | Tamaño |
| --- | --- | --- |
| `—Pngtree—2 5d learn know how_4117072.jpg` | `assets/img/experiencia-fondo.webp` | ~1920 px de ancho; bajo un velo rojo semitransparente, así que admite calidad baja (~60). Objetivo: menos de 150 KB |
| `foto.jpg` | `assets/img/foto.webp` | ~800 px de ancho (el contenedor nunca la muestra más grande). Objetivo: menos de 150 KB |
| — | `assets/img/og-edwin.jpg` | 1200×630, encuadrada en la cara, en JPG (no todas las redes leen WebP), menos de 300 KB para que WhatsApp la muestre |

Los originales se borran del repo, porque siguen en el historial. Las capturas de proyectos ya están en WebP y no cambian. SAB conserva sus 4 capturas, incluida `04-login.webp`, que existe y cumple la regla de datos de terceros.

### `<head>` para compartir

```text
<title>Edwin Adrada Ruiz | Ingeniero de Sistemas · Desarrollador Backend</title>
<meta name="description" content="(120-160 caracteres)">
<link rel="canonical" href="https://edwinar99.github.io/Portafolio/">
og:type=website · og:url=(la misma) · og:title=(el título) · og:description=(la descripción)
og:image=https://edwinar99.github.io/Portafolio/assets/img/og-edwin.jpg · og:image:width/height · og:locale=es_CO
```

`twitter:card=summary_large_image` reutiliza los mismos valores. El `og:locale` facilita después agregar `og:locale:alternate` en el cambio de idiomas.

### Formulario

- Cada campo lleva un `<label for>` con el texto del placeholder actual, ya corregido ("Nombre completo", "Correo electrónico", "Asunto", "Mensaje"), y la clase `visualmente-oculto` (el patrón clip/1 px). Se ve igual que hoy, pero el nombre se mantiene al escribir en el campo.
- `<input type="text" name="_honey" class="visualmente-oculto" tabindex="-1" autocomplete="off" aria-hidden="true">`. FormSubmit descarta los envíos que lo traen lleno.
- Siguen `_captcha=false`, `_template=table` y `_next`. El botón de envío pasa a "Enviar mensaje".
- Alternativa descartada: `_captcha=true`. Agrega una pantalla de reCAPTCHA de FormSubmit después de enviar.

### Texto

Solo correcciones: tildes ("aplicación", "específicamente", "gestión", "también", "Dirección" → "Correo electrónico"); "me destaco profesionalmente desarrollo web" → "me destaco profesionalmente en el desarrollo web"; se quitan las comillas de los dos párrafos; menú "TECNOLOGÍAS"; pie "© 2026". No se agregan ni se quitan ideas.

### Limpieza

Se eliminan el bloque comentado `<!--<section id="servicios">…-->` y su `<li>` comentado en el menú, y los cuatro enlaces ocultos a Facebook e Instagram (encabezado y pie). También se borra `assets/file/CV_JESUS_EDWIM_ADRADA_RUIZ.pdf`, y la carpeta `assets/file/` si queda vacía. Si quedan reglas CSS sin uso (servicios, `.fa-*`), se borran.

## Risks / Trade-offs

- [Al cambiar las etiquetas de los títulos, algún texto puede cambiar de tamaño o margen por estilos por defecto del navegador] → Comparar capturas de cada sección, antes y después, en escritorio y a 900 px o menos.
- [Un trazado SVG copiado mal o un ícono olvidado deja un hueco] → Buscar `fa-` en el repo al terminar, que debe dar cero resultados, y revisar cada ícono a simple vista.
- [Las redes guardan en caché la vista previa vieja] → Forzar la actualización con el Post Inspector de LinkedIn y el depurador de compartidos de Facebook después de publicar.
- [La imagen de fondo con calidad 60 puede mostrar bandas de color] → Revisarla bajo el velo real. Si se ven, subir la calidad sin pasar de 150 KB.
- [El honeypot no detiene a los bots que leen CSS] → Se acepta para el volumen de un portafolio. Si el spam sigue, se puede activar el captcha en otro cambio.

## Migration Plan

Se publica de una vez con el push a la rama de GitHub Pages. Para volver atrás basta con revertir el commit, porque no hay datos ni servicios que migrar.
