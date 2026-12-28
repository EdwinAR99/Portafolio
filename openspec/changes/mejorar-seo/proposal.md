# Proposal

## Why

Edwin quiere que quien busque "Edwin Adrada Ruiz Portafolio" encuentre su sitio. Hoy el título de la página no contiene la palabra "Portafolio", el sitio no tiene mapa para buscadores, y ni el repositorio ni el perfil de GitHub enlazan a él.

## What Changes

- Cambiar el título a "Edwin Adrada Ruiz | Portafolio · Desarrollador Backend" y, en inglés, a "Edwin Adrada Ruiz | Portfolio · Backend Developer". También cambia en la vista previa al compartir.
- Cambiar el saludo visible de la portada a "Bienvenidos a mi portafolio" y su equivalente en inglés.
- Declarar datos estructurados que identifiquen la página como el perfil de Edwin y la relacionen con su GitHub y su LinkedIn.
- Publicar un `sitemap.xml` con las dos versiones del sitio.
- Registrar el sitio en Google Search Console y pedir su indexación. Este paso requiere la cuenta de Google de Edwin.
- Enlazar el portafolio desde el repositorio, el perfil de GitHub y LinkedIn. Estos pasos los hace o autoriza Edwin.

Fuera de alcance:

- garantizar una posición en los resultados, que decide cada buscador
- comprar un dominio propio
- `robots.txt`: los buscadores solo lo leen en la raíz de `edwinar99.github.io`, que no pertenece a este repositorio
- analítica de visitas.

## Capabilities

### New Capabilities
<!-- Ninguna: el propósito de `vista-al-compartir` ya incluye cómo se identifica el sitio en buscadores. -->

### Modified Capabilities

- `vista-al-compartir`: cambia el título de la página, y se agregan el nombre del sitio como texto visible, los datos estructurados y el mapa del sitio.

## Impact

- `index.html` y `en/index.html`: `<title>`, `og:title`, saludo de la portada y bloque JSON-LD.
- `assets/css/styles.css`: en móvil, la portada crece con su contenido para que el encabezado no tape el saludo.
- `sitemap.xml` y `google78193c54dd201eb7.html` (verificación de Search Console): archivos nuevos en la raíz del repositorio.
- Fuera del código: Search Console, ajustes del repositorio y perfiles de GitHub y LinkedIn.
