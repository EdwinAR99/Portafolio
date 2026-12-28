# Tasks

## 1. Capturas

- [x] 1.1 Descargar `inicio.png`, `sesion.png`, `musica.png` y `modo-domicilios.png` de `docs/capturas/` del repositorio de Dúo Ride, y revisarlas según el requisito "Capturas sin datos completos de terceros". Verificar que ninguna muestra datos personales.
- [x] 1.2 Convertirlas a WebP en `assets/img/proyectos/duo-ride/`, con los nombres de `design.md`. Verificar que existen las 4, que ninguna supera 100 KB, que el texto se lee al ampliarlas y que los PNG no quedan en el repositorio.

## 2. Tarjeta

- [x] 2.1 Agregar en `index.html` la quinta `.proyecto-card.proyecto-card--ancha`, después de Cuadre, con el título, el contexto, el párrafo, las 4 capturas y las acciones de `design.md`. Verificar que la línea de contexto no es un enlace y que "Ver código" abre el repositorio en una pestaña nueva.
- [x] 2.2 Agregar la misma tarjeta en `en/index.html`, con textos y `alt` en inglés y rutas `../assets/`. Verificar que las 4 imágenes cargan.

## 3. Estilos

- [x] 3.1 Agregar `.proyecto-card--ancha` a todo el ancho y en fila. Verificar en escritorio que ocupa la tercera fila sin huecos, que las 4 capturas se ven completas y que las otras tarjetas no cambian.
- [x] 3.2 Volver a la disposición vertical en 900 px o menos. Verificar a 900 px y a 360 px que se ve igual que la de Cuadre y que no hay desplazamiento horizontal.
- [x] 3.3 Actualizar el `?v=` de `styles.css` en las dos páginas. Verificar en una recarga que se aplican los estilos nuevos.

## 4. Revisión final

- [x] 4.1 Probar la galería en las dos páginas. Verificar que la tercera captura abre el visor en "3 de 4" ("3 of 4" en inglés), que "Ver galería" abre la primera y que todo funciona con teclado.
- [x] 4.2 Ejecutar la comprobación de paridad del README. Verificar que solo aparecen las diferencias admitidas.
- [x] 4.3 Recorrer cada escenario de `specs/proyectos/spec.md` de este cambio, en escritorio y en móvil. Verificar que todos se cumplen y que la consola no muestra errores.

## Workflow follow-up

- Archivar el cambio cuando esté publicado y revisado.
