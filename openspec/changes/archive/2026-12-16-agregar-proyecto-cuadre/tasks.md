# Tasks

## 1. Capturas y contenido

- [x] 1.1 Recibir las 4 capturas de Cuadre, tomadas en el mismo teléfono y en vertical, y anotar qué pantalla muestra cada una. Verificar que las 4 tienen la misma proporción.
- [x] 1.2 Revisar las 4 capturas según el requisito "Capturas sin datos completos de terceros". Verificar que los saldos, cuentas y movimientos son de ejemplo y no finanzas reales; si no lo son, volver a tomarlas con datos de ejemplo.
- [x] 1.3 Convertir las capturas a WebP de unos 720 px de ancho, con calidad cercana a 80, en `assets/img/proyectos/cuadre/01-<pantalla>.webp` a `04-<pantalla>.webp`. Verificar que existen las 4, que ninguna supera unos 100 KB y que el texto de la app se lee al ampliarlas.
- [x] 1.4 Dejar los originales fuera del sitio publicado. Verificar con `git status` que solo se suben los 4 `.webp`.
- [x] 1.5 Redactar el párrafo de Cuadre: qué es, qué hace, que funciona sin conexión con los datos solo en el teléfono, y su stack al final (JavaScript, Capacitor y Chart.js). Verificar que no menciona descargas ni promete funciones que el README no describe.

## 2. Tarjeta de Cuadre en el HTML

- [x] 2.1 Agregar en `index.html` la cuarta `.proyecto-card`, después de Sistema de Gestión Docente, con título "Cuadre", `<span class="proyecto-contexto">Proyecto personal · 2026</span>` y el párrafo. Verificar en el navegador el orden BeMyself, SAB, Gestión Docente, Cuadre, y que la línea de contexto no es un enlace.
- [x] 2.2 Maquetar la vista previa como `.proyecto-preview.proyecto-preview--movil[data-galeria]`, con 4 botones `.galeria-mini` que llevan `data-src`, `data-alt` y la imagen completa con `alt` "Cuadre: <pantalla y qué muestra>" y `loading="lazy"`, sin `.galeria-principal`. Verificar que cada imagen tiene un `alt` distinto que nombra el proyecto y la pantalla.
- [x] 2.3 Agregar las acciones "Ver galería" (`data-abrir-galeria`) y "Ver código", que apunta a `https://github.com/EdwinAR99/cuadre` con `target="_blank" rel="noopener"`, ícono de GitHub y el mismo estilo secundario que "Ir al sitio" de SAB. Verificar que "Ver código" abre el repositorio en una pestaña nueva, que solo Cuadre lo muestra y que no hay enlace al APK.

## 3. Estilos

- [x] 3.1 Cambiar `.proyectos-grid` a `repeat(2, 1fr)` y mantener una sola columna en `@media (max-width: 900px)`. Verificar en escritorio que hay 2 filas de 2 (BeMyself y SAB, Gestión Docente y Cuadre), y que la captura desplazable de BeMyself y las galerías de SAB y Gestión Docente siguen viéndose y funcionando bien.
- [x] 3.2 Estilar `.proyecto-preview--movil`: las 4 capturas en una fila centrada sobre el fondo oscuro, a unos 250 px de alto, con `object-fit: contain`, foco visible y la miniatura que se ilumina al pasar el puntero. Verificar que las 4 pantallas se ven completas de arriba abajo y que la tarjeta queda a la altura de Gestión Docente en su fila.
- [x] 3.3 Ajustar `.proyecto-preview--movil` para 900 px o menos: botones con `flex: 1` y `min-width: 0`, e imágenes al 100 % de ancho con altura automática. Verificar a 900 px y a 360 px que las 4 capturas siguen en una fila, sin recorte y sin desplazamiento horizontal de la página.

## 4. Comportamiento de la galería y el visor

- [x] 4.1 En `iniciarGalerias()` de `scripts.js`, cuando la galería no tiene `.galeria-principal`, hacer que pulsar una captura cargue las capturas de esa galería y abra el visor en el índice pulsado. Si la galería tiene imagen principal, se mantiene el comportamiento actual. Verificar que al pulsar la tercera captura de Cuadre el visor se abre en "3 de 4", y que en SAB y en Gestión Docente las miniaturas siguen cambiando la imagen principal.
- [x] 4.2 Verificar el visor con Cuadre: "Ver galería" abre la primera captura completa sin desplazar la página, las flechas recorren las 4 capturas, se cierra con el botón, con Escape y con clic fuera, y todo se puede usar solo con teclado. Si alguna captura vertical se recorta, ajustar `.visor-img`.
- [x] 4.3 Actualizar el parámetro de versión (`?v=`) de `styles.css` y `scripts.js` en `index.html`. Verificar en una recarga sin caché que se cargan los estilos y el script nuevos.

## 5. Revisión final

- [x] 5.1 Recorrer la sección completa en escritorio y a 900 px o menos, y revisar cada escenario de `specs/proyectos/spec.md` de este cambio. Verificar que todos se cumplen y que la consola del navegador no muestra errores.

## Workflow follow-up

- Archivar el cambio con `openspec archive agregar-proyecto-cuadre` cuando esté publicado y revisado. Así la spec `proyectos` se actualiza con las cuatro tarjetas.
