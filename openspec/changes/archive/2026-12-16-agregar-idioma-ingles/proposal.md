# Proposal

## Why

El portafolio solo está en español. Para postular a empleos remotos o en el exterior, Edwin necesita un enlace que se abra directamente en inglés y que también se vea en inglés al compartirlo en LinkedIn. Se hace después de corregir la calidad y de agregar Cuadre, para traducir una sola vez el contenido ya final.

## What Changes

- Nueva página `en/index.html` con todo el portafolio traducido al inglés: encabezado, inicio, Sobre mí, experiencia, stack, proyectos, contacto, pie, textos alternativos, nombres accesibles y metadatos.
- La raíz (`/`) sigue en español. No hay redirección automática según el idioma del navegador.
- Selector "ES | EN" en el encabezado de ambas páginas. Lleva a la misma sección en el otro idioma.
- Cada página declara su idioma, su URL canónica, su versión alternativa (`hreflang` es, en y `x-default`) y su propia vista previa Open Graph (`es_CO` / `en_US`).
- El formulario en inglés vuelve a `/en/` tras enviar.
- En `/en/`, "Download CV (Spanish)" lleva al mismo CV en español en Google Drive, porque todavía no hay versión en inglés.
- `scripts.js` y `styles.css` se comparten. El único texto que arma el script (el contador del visor, "3 de 4" / "3 of 4") se toma del idioma de la página.
- No se traducen los nombres de empresas, productos y proyectos, ni los `id` de las secciones, ni las capturas, que muestran apps reales en español.
- Edwin revisa la traducción antes de publicar.

Fuera de alcance:

- un CV en inglés
- otros idiomas
- detección automática del idioma
- traducir las capturas o el contenido de los sitios enlazados
- un sistema de build o plantillas para generar las dos páginas

## Capabilities

### New Capabilities

- `idiomas`: el portafolio en español y en inglés. Cubre las direcciones de cada idioma, el idioma por defecto, la paridad de contenido y estructura entre ambas páginas, el selector de idioma, los metadatos por idioma y qué elementos no se traducen.

### Modified Capabilities
<!-- Ninguna. Las specs existentes (`experiencia-laboral`, `proyectos` y las que crea `mejorar-calidad-general`) describen la versión en español; `idiomas` exige que la versión en inglés las cumpla con el texto traducido. -->

## Impact

- `en/index.html` (nuevo): copia estructural de `index.html` con el texto en inglés y rutas `../assets/`.
- `index.html`: selector de idioma, `hreflang` y `og:locale:alternate`.
- `assets/js/scripts.js`: el contador del visor según `<html lang>`; el selector conserva la sección actual.
- `assets/css/styles.css`: estilo del selector.
- Mantenimiento: todo cambio futuro de estructura o contenido debe aplicarse a las dos páginas.
- Depende de que se apliquen antes `mejorar-calidad-general` y `agregar-proyecto-cuadre`.
- No hay dependencias nuevas.
