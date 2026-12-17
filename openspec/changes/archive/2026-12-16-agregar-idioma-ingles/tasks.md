# Tasks

## 1. Requisitos previos

- [x] 1.1 Comprobar que `mejorar-calidad-general` y `agregar-proyecto-cuadre` ya están aplicados en `index.html`: sprite SVG, un solo `h1`, `<main>`, Open Graph y la tarjeta de Cuadre. Verificar que buscar `fa-` no devuelve nada y que hay cuatro `.proyecto-card`. Si falla, detenerse.

## 2. Página en inglés

- [x] 2.1 Crear `en/index.html` como copia de `index.html`, con `lang="en"` y todas las rutas a `../assets/`. Verificar en `/en/` que cargan CSS, JS, imágenes y fuente, y que la consola no muestra errores 404.
- [x] 2.2 Traducir según el glosario del diseño el encabezado, el menú, el inicio, "Sobre mí" (con "Download CV (Spanish)") y el pie. Verificar que no queda texto visible en español en esas partes.
- [x] 2.3 Traducir las cinco entradas de experiencia, en primera persona y en pasado, con fechas en el formato del glosario y empresas y tecnologías sin traducir. Verificar que coinciden una a una con las entradas en español.
- [x] 2.4 Traducir la sección de stack y las cuatro tarjetas de proyecto (contexto, párrafo y acciones), sin traducir los nombres de proyecto. Verificar que las capturas y los enlaces son los mismos que en español.
- [x] 2.5 Traducir todos los `alt`, `aria-label` y textos del visor, y el formulario: etiquetas, textos de ejemplo, botón y `_next` hacia `/en/`. Verificar que buscar con `grep -n` palabras frecuentes del español ("de ", "Ver ", "Captura", "Correo") en `en/index.html` solo devuelve nombres propios.

## 3. Selector y metadatos

- [x] 3.1 Agregar el selector "ES | EN" de ambas páginas, según el diseño, y su estilo en `styles.css`. Verificar que en cada página el idioma actual se ve activo y no es un enlace, que el otro abre la otra versión, que se alcanza con Tab, y que cabe en el encabezado a 1280 px, 900 px y 360 px.
- [x] 3.2 Agregar en ambas páginas los `hreflang` (es, en y `x-default`), `canonical`, `og:locale`, `og:locale:alternate` y `og:url`, y los `title` y `description` en inglés en `/en/`. Verificar que la descripción en inglés mide entre 120 y 160 caracteres y que todas las URL son absolutas.

## 4. Script compartido

- [x] 4.1 En `scripts.js`, tomar el idioma de `<html lang>`, crear `TEXTOS` y usarlo en el contador del visor. Verificar que el visor muestra "2 of 4" en `/en/` y "2 de 4" en `/`.
- [x] 4.2 Actualizar el `hash` del enlace `[data-idioma]` cada vez que cambia la sección activa. Verificar que al pulsar "EN" desde Proyectos se abre `/en/#proyectos`, y que al volver con "ES" desde Contact se abre `/#contacto`. Verificar también que, con JS desactivado, el selector lleva al inicio de la otra versión.
- [x] 4.3 Actualizar el `?v=` de CSS y JS en ambas páginas. Verificar en una recarga sin caché que se cargan los archivos nuevos.

## 5. Paridad y documentación

- [x] 5.1 Ejecutar la comprobación de paridad del diseño: extraer `id=`, `class=`, `src=` y `href=` de las dos páginas, normalizar las rutas y aplicar `diff`. Verificar que las únicas diferencias son las admitidas (`<head>`, selector, `_next` y enlaces entre versiones).
- [x] 5.2 Documentar en `README.md` que el sitio tiene dos páginas, la regla de aplicar cada cambio a las dos y el comando de comprobación de paridad. Verificar que el comando del README, copiado tal cual, da el mismo resultado que en la tarea 5.1.

## 6. Revisión

- [x] 6.1 Entregar a Edwin la traducción completa para su revisión e incorporar sus correcciones. Verificar que Edwin aprueba el texto antes de publicar.
- [x] 6.2 Recorrer `/en/` en escritorio y a 900 px o menos: menú, galerías, visor, formulario y teclado. Verificar que todo funciona igual que en `/` y que la consola no muestra errores.

## Workflow follow-up

- Después de publicar: revisar `/en/` con el Post Inspector de LinkedIn, enviar un mensaje de prueba desde el formulario en inglés y confirmar que la página vuelve a `/en/`.
- Archivar el cambio con `openspec archive agregar-idioma-ingles` para crear la spec `idiomas`.
