# Design

## Context

Estado del sitio publicado, revisado el 2026-12-28:

| Señal | Estado |
| --- | --- |
| Las dos páginas responden 200, con canónica, `hreflang` y descripción | Bien |
| "Portafolio" en el título | Falta |
| Datos estructurados | Faltan |
| `/Portafolio/sitemap.xml` | 404 |
| Sitio web en el repositorio y en el perfil de GitHub | Vacíos |

No se comprobó si Google ya indexó el sitio ni en qué posición aparece; Search Console lo dirá.

La motivación está en `proposal.md` y los requisitos en `specs/vista-al-compartir/spec.md`.

## Goals / Non-Goals

**Goals:**

- Que las páginas digan con claridad que son el portafolio de Edwin Adrada Ruiz.
- Que Google conozca las dos direcciones y se pueda medir si las indexó.

**Non-Goals:**

- Competir por búsquedas genéricas como "desarrollador backend Colombia".
- Repetir palabras clave en textos ocultos.

## Decisions

### Título

El nombre va primero, después "Portafolio" y después el cargo. "Ingeniero de Sistemas" sale del título para que no se corte en los resultados, y sigue en el `<h1>` y en la descripción.

- Alternativa descartada: agregar "Portafolio" al título actual. Pasa de 70 caracteres y los buscadores suelen recortarlo.

### Saludo de la portada

Cambia solo el texto de `.bienvenida`. El `<h1>` no se toca, porque ya contiene el nombre completo.

En pantallas de 900 px o menos, el saludo más largo quedaba bajo el encabezado fijo, porque la portada medía exactamente el alto de la pantalla. Ahora usa ese alto como mínimo, crece con el contenido y reserva el espacio del encabezado.

### Datos estructurados

Un bloque `<script type="application/ld+json">` en el `<head>` de cada página, con tipo `ProfilePage` y una `Person` en `mainEntity`: `name`, `jobTitle`, `image`, `url` y `sameAs` con GitHub y LinkedIn. `url` es la canónica en español en ambas páginas, porque es la misma persona; `inLanguage` y `jobTitle` siguen el idioma de cada página.

### Mapa del sitio

`sitemap.xml` se escribe a mano, con las dos direcciones. Las alternativas por idioma ya están en el `<head>`, así que no se repiten. Como no puede haber un `robots.txt` efectivo, el mapa se envía desde Search Console.

### Search Console

Se usa una propiedad de tipo prefijo de URL para `https://edwinar99.github.io/Portafolio/`, verificada con el archivo HTML que entrega Google (`google78193c54dd201eb7.html`), publicado en la raíz del repositorio. No se puede verificar por DNS porque el dominio es de GitHub. El archivo es público por diseño y no se borra: Google lo vuelve a consultar para mantener la verificación.

### Enlaces hacia el portafolio

Se pone la dirección en el campo de sitio web del repositorio y del perfil de GitHub, y en LinkedIn. Son perfiles con el mismo nombre, así que ayudan a relacionar el sitio con Edwin.

## Risks / Trade-offs

- [Indexar tarda días o semanas y no hay posición garantizada] → La tarea termina al enviar la solicitud; el resultado se revisa después en Search Console.
- [La vista previa ya guardada en LinkedIn o WhatsApp puede mostrar el título anterior] → Se acepta; se renueva sola, y LinkedIn permite forzarlo con su Post Inspector.
- [La ruta `github.io/Portafolio` pesa menos que un dominio propio] → Se acepta por ahora. Si no basta, un dominio propio sería otro cambio.
- [Los datos estructurados pueden quedar desactualizados] → Se limitan a datos que casi no cambian.
