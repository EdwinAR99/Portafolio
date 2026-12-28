# Proposal

## Why

Edwin busca empleo y hoy la única forma de escribirle desde el portafolio es el formulario. Un reclutador suele preferir el correo o WhatsApp, y en el móvil ni siquiera ve los enlaces a GitHub y LinkedIn, porque el sitio los oculta en pantallas de 900 px o menos, también en el pie.

## What Changes

- Agregar íconos de correo y WhatsApp junto a los de GitHub y LinkedIn, en el encabezado y en el pie.
- Mostrar en la sección de contacto el correo (edwinadradaruiz99@gmail.com) y el número (+57 322 908 8679) escritos, junto al formulario.
- Abrir WhatsApp con un mensaje inicial en el idioma de la página.
- Mostrar los cuatro íconos también en pantallas de 900 px o menos: en el pie y dentro del menú desplegable.
- Aplicar todo en la versión en español y en la versión en inglés.

Fuera de alcance:

- cambios en los campos o el envío del formulario
- botón flotante de WhatsApp
- agregar el correo o el número a los datos estructurados para buscadores.

## Capabilities

### New Capabilities

- `contacto-directo`: medios para contactar a Edwin sin usar el formulario, dónde aparecen y qué abre cada uno.

### Modified Capabilities
<!-- Ninguna: `formulario-contacto` no cambia, y `accesibilidad` ya exige nombre accesible en los enlaces con ícono. -->

## Impact

- `index.html` y `en/index.html`: encabezado, menú, sección de contacto, pie y dos íconos nuevos en el sprite.
- `assets/css/styles.css`: datos de contacto y visibilidad de los íconos en móvil.
- `README.md`: el enlace de WhatsApp pasa a ser una diferencia admitida entre las dos páginas.
- Privacidad: el correo y el número quedan públicos en el sitio y en el historial de git.
