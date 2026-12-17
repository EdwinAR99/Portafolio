# Tasks

## 1. Base para comparar

- [x] 1.1 Antes de tocar nada, tomar capturas de cada sección en escritorio y a 900 px o menos, guardarlas fuera del repo y anotar el peso total de la página en la pestaña Red del navegador. Verificar que hay una captura por sección en ambos anchos.

## 2. Correcciones y limpieza

- [x] 2.1 Eliminar el bloque comentado de "Mis servicios", su `<li>` comentado y los cuatro enlaces ocultos a Facebook e Instagram, más las reglas CSS que queden sin uso. Verificar que una búsqueda de `servicios`, `facebook` e `instagram` en el repo no devuelve nada.
- [x] 2.2 Borrar `assets/file/CV_JESUS_EDWIM_ADRADA_RUIZ.pdf` (y la carpeta si queda vacía). Verificar que "Descargar CV" sigue abriendo el enlace de Google Drive.

## 3. Texto

- [x] 3.1 Corregir la ortografía de inicio, "Sobre mí" y formulario, arreglar "me destaco profesionalmente en el desarrollo web" y quitar las comillas de los dos párrafos. Verificar comparando con el texto anterior que no se agregó ni quitó ninguna idea.
- [x] 3.2 Cambiar el menú a "TECNOLOGÍAS" y el pie a "© 2026". Verificar en el navegador.

## 4. Accesibilidad

- [x] 4.1 Quitar `user-scalable=no` del `viewport`. Verificar en un teléfono, o en el emulador del navegador, que se puede ampliar con zoom.
- [x] 4.2 Aplicar la jerarquía de títulos del diseño (logo sin título, `h1` en el saludo, `h2.titulo-seccion` en cada sección, `h3` en tarjetas, `p.empresa`, `p.saludo`, `p.subtitulo`) y envolver las secciones en `<main>`. Pasar los selectores CSS a clases con los mismos valores. Verificar con una extensión de esquema de títulos que hay un solo `h1` y un `h2` por sección sin saltos, y que las capturas de la tarea 1.1 coinciden con el resultado.
- [x] 4.3 Cambiar `#icono-nav` a `<button>` con `aria-label`, `aria-expanded` y `aria-controls`, y quitarle los estilos por defecto. Verificar que con Tab y Enter se abre y se cierra el menú a 900 px o menos, que `aria-expanded` cambia y que se ve igual que antes.
- [x] 4.4 Poner `alt="Foto de Edwin Adrada Ruiz"` en la foto, `aria-label` en los enlaces de GitHub y LinkedIn (con `target="_blank" rel="noopener"`) y `aria-hidden="true"` en los íconos decorativos. Verificar con el árbol de accesibilidad del navegador que cada enlace con solo ícono tiene nombre.

## 5. Íconos SVG en lugar de Font Awesome

- [x] 5.1 Crear el sprite `<svg hidden>` al inicio de `<body>` con los 9 `<symbol>` (bars, github, linkedin, calendar-days, arrow-up-right-from-square, images, xmark, chevron-left, chevron-right) y el comentario de atribución CC BY 4.0, más la regla `.icono` en el CSS. Verificar que cada símbolo se ve bien en una página de prueba o en el propio sitio.
- [x] 5.2 Reemplazar cada `<i class="fa-…">` por su `<svg class="icono"><use href="#i-…"></use></svg>` y quitar el `<link>` de Font Awesome. Verificar que buscar `fa-` en el repo no da resultados, que la pestaña Red no pide nada a `cdnjs` y que cada ícono tiene el mismo tamaño y color que en las capturas de la tarea 1.1.

## 6. Rendimiento

- [x] 6.1 Convertir el fondo de Experiencia a `assets/img/experiencia-fondo.webp` y la foto a `assets/img/foto.webp`, actualizar las rutas y borrar los originales. Verificar que cada archivo pesa menos de 150 KB y que el fondo no muestra bandas de color bajo el velo.
- [x] 6.2 Mover Montserrat del `@import` al `<head>`, con `preconnect` a los dos dominios de Google Fonts. Verificar que el CSS ya no tiene `@import` y que el texto sigue en Montserrat con los pesos 200, 400 y 600.
- [x] 6.3 Cargar `scripts.js` con `defer` y actualizar el `?v=` de CSS y JS. Verificar en una recarga sin caché que menú, galerías y visor funcionan.
- [x] 6.4 En `scripts.js`, dejar una sola `seleccionar()` genérica, separar el cierre del menú en su propia función, agrupar el `scroll` con `requestAnimationFrame` y cambiar los `onclick` en línea por `addEventListener`. Verificar que el enlace activo del menú sigue la sección visible, que desplazarse ya no cierra el menú móvil, que pulsar un enlace sí lo cierra, y que no queda ningún `onclick=` en el HTML.

## 7. Vista al compartir

- [x] 7.1 Crear `assets/img/og-edwin.jpg` (1200×630, encuadrada en la cara, menos de 300 KB). Verificar las dimensiones y el peso.
- [x] 7.2 Poner en el `<head>` el nuevo `<title>`, la `meta description` (120 a 160 caracteres), `canonical`, las etiquetas Open Graph y la tarjeta de Twitter según el diseño. Verificar con un contador que la descripción mide entre 120 y 160 caracteres, y que todas las URL son absolutas y apuntan a `https://edwinar99.github.io/Portafolio/`.

## 8. Formulario

- [x] 8.1 Agregar un `<label for>` con la clase `visualmente-oculto` a cada campo, con "Nombre completo", "Correo electrónico", "Asunto" y "Mensaje", y cambiar el botón a "Enviar mensaje". Verificar que el formulario se ve igual que antes, y que el árbol de accesibilidad nombra cada campo aunque ya tenga texto escrito.
- [x] 8.2 Agregar el campo `_honey` oculto y fuera del recorrido con Tab. Verificar que la tecla Tab no lo alcanza y que el navegador sigue bloqueando el envío con campos vacíos o con un correo sin "@".

## 9. Revisión final

- [x] 9.1 Recorrer el sitio en escritorio y a 900 px o menos, y compararlo con las capturas de la tarea 1.1. Verificar que el aspecto no cambió y que la galería de SAB sigue con sus 4 capturas.
- [x] 9.2 Pasar Lighthouse (móvil) y comparar el peso total con el de la tarea 1.1. Verificar que la página pesa menos, que Accesibilidad y SEO no marcan zoom bloqueado, imágenes sin `alt`, enlaces sin nombre, campos sin etiqueta ni falta de `meta description`, y que la consola no muestra errores.
- [x] 9.3 Recorrer todo el sitio solo con teclado. Verificar que se alcanzan el menú, los enlaces, las galerías, el visor y el formulario, y que el foco siempre se ve.

## Workflow follow-up

- Después de publicar: enviar un mensaje de prueba por el formulario y confirmar que llega a Edwin y que la página vuelve al portafolio.
- Después de publicar: revisar la vista previa con el Post Inspector de LinkedIn y con el depurador de compartidos de Facebook (que también refresca WhatsApp).
- Archivar el cambio con `openspec archive mejorar-calidad-general` una vez revisado, para crear las specs `accesibilidad`, `vista-al-compartir` y `formulario-contacto`.
