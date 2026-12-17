# Design

## Context

Este cambio parte del `index.html` que dejan `mejorar-calidad-general` y `agregar-proyecto-cuadre`:

- un solo `h1`, `<main>` e íconos en un sprite SVG en línea
- un `<head>` con `title`, `description`, `canonical`, Open Graph (`og:locale=es_CO`) y Twitter
- `scripts.js` con `defer`, una `seleccionar()` genérica y el `scroll` agrupado con `requestAnimationFrame`
- cuatro tarjetas de proyecto

GitHub Pages sirve `en/index.html` en `/Portafolio/en/`. No hay paso de build.

El único texto fijo de `scripts.js` es el contador del visor: `alt + " (" + n + " de " + total + ")"`. Los `aria-label` del visor, del menú y de las redes ya están en el HTML, así que cada página tiene los suyos.

Motivación en `proposal.md`; requisitos en `specs/idiomas/spec.md`.

## Goals / Non-Goals

**Goals:**

- Que `en/index.html` sea estructuralmente idéntico a `index.html`, de modo que comparar las dos páginas muestre solo diferencias de texto y de rutas.
- Un solo `scripts.js` y un solo `styles.css` para ambas páginas.
- Que el sitio funcione sin JS en los dos idiomas. El JS solo mejora el selector, haciendo que conserve la sección.

**Non-Goals:**

- Generar las dos páginas desde una plantilla o un diccionario. Se descartó al elegir dos páginas sin build. Si las páginas llegan a desfasarse a menudo, se puede revisar en otro cambio.
- Traducir el contenido de `alt` de las capturas de proyectos de manera distinta a una traducción directa.

## Decisions

### Estructura de archivos

- `en/index.html` es una copia de `index.html` con: `lang="en"`, rutas `../assets/…`, textos traducidos y metadatos propios. El `?v=` de CSS y JS es el mismo en ambas páginas.
- Los `id` de secciones y de entradas de experiencia (`#sobremi`, `#proyectos`, `#exp-gse`…) no se traducen, así los anclajes y el JS sirven en las dos páginas.
- Alternativa descartada: `index-en.html` en la raíz. `/en/` es una URL más clara para compartir y deja espacio para otro idioma.

### Selector de idioma

En el encabezado, junto a las redes (de modo que en pantallas de 900 px o menos quede visible al lado del botón del menú):

```html
<!-- en index.html -->
<div class="idiomas">
  <span aria-current="true">ES</span> |
  <a href="./en/" hreflang="en" lang="en" aria-label="Read in English" data-idioma>EN</a>
</div>
<!-- en en/index.html -->
<div class="idiomas">
  <a href="../" hreflang="es" lang="es" aria-label="Ver en español" data-idioma>ES</a> |
  <span aria-current="true">EN</span>
</div>
```

- Sin JS lleva al inicio de la otra versión. Con JS, cada vez que cambia la sección activa (la detección del `scroll` ya existe), se actualiza el `hash` del enlace `[data-idioma]`. Así se conserva la sección.
- El idioma activo es un `<span>`, no un enlace, y se resalta con el mismo color que el enlace `seleccionado` del menú.
- Alternativa descartada: un `<select>` o una bandera. Con dos idiomas, dos códigos de texto son más claros y accesibles, y una bandera representa países, no idiomas.

### Textos del script según el idioma

```js
const idioma = document.documentElement.lang.startsWith("en") ? "en" : "es";
const TEXTOS = { es: { de: "de" }, en: { de: "of" } };
```

El contador del visor usa `TEXTOS[idioma].de`. Cualquier texto que el script genere más adelante se agrega a `TEXTOS`, no a cadenas sueltas.

### Metadatos

| Etiqueta | `index.html` | `en/index.html` |
| --- | --- | --- |
| `<html lang>` | `es` | `en` |
| `canonical` | `…/Portafolio/` | `…/Portafolio/en/` |
| `alternate hreflang` | `es` → `/`, `en` → `/en/`, `x-default` → `/` | lo mismo, en ambas páginas |
| `og:locale` / `og:locale:alternate` | `es_CO` / `en_US` | `en_US` / `es_CO` |
| `og:url` | `…/Portafolio/` | `…/Portafolio/en/` |
| `og:image` | `og-edwin.jpg` (URL absoluta) | la misma imagen |
| `title` | el actual | "Edwin Adrada Ruiz \| Systems Engineer · Backend Developer" |
| `description` | la actual | traducida, de 120 a 160 caracteres |

### Formulario

En `/en/`, `_next` apunta a `https://edwinar99.github.io/Portafolio/en/`. Las etiquetas y los textos de ejemplo se traducen: "Full name", "Email address", "Subject", "Message" y "Send message". `_template` y `_honey` no cambian. Los correos que recibe Edwin muestran los nombres de los campos (`name`, `email`…), que ya están en inglés.

### Glosario de traducción

Para mantener la coherencia del texto en inglés:

| Español | Inglés |
| --- | --- |
| Ingeniero de Sistemas | Systems Engineer |
| Desarrollador Fullstack / Junior / Back / Tester | Full-Stack Developer / Junior Developer / Back-End Developer / Tester |
| ADSO | ADSO (Software Analysis and Development, SENA) en su primera mención |
| Sobre mí · Experiencia laboral · Stack tecnológico · Proyectos · Contacta conmigo | About me · Work experience · Tech stack · Projects · Contact me |
| Menú: INICIO … CONTACTO | HOME · ABOUT · EXPERIENCE · TECHNOLOGIES · PROJECTS · CONTACT |
| Trabajo de grado · Universidad del Cauca · 2025 | Undergraduate thesis · Universidad del Cauca · 2025 |
| Proyecto personal · 2026 | Personal project · 2026 |
| Ver sitio · Ir al sitio · Ver galería · Ver código | View site · Visit site · View gallery · View code |
| Descargar CV | Download CV (Spanish) |
| Fechas: NOVIEMBRE 2026 - DICIEMBRE 2026 | NOVEMBER 2026 - DECEMBER 2026 (mismo formato en mayúsculas) |
| © 2026 | © 2026 |

- Los párrafos de experiencia se mantienen en primera persona y en pasado ("I developed…"), como exige `experiencia-laboral`.
- "Universidad del Cauca" no se traduce, porque es un nombre propio.
- Las cifras usan formato inglés: "15,000 users", "about 6 seconds".

### Mantener las dos páginas iguales

- La comprobación de paridad compara las dos páginas después de normalizarlas: se quita el texto y se cambian `../assets/` por `./assets/`. Así quedan solo la estructura, los `id`, las clases, los `src` y los `href`. Las únicas diferencias admitidas son las del `<head>`, el selector, `_next` y los enlaces a la otra versión. Un pequeño comando (`grep -o` de `id=`, `class=`, `src=` y `href=` más `diff`) basta, y no queda como dependencia del sitio.
- El `README.md` documenta la regla: todo cambio en una página se aplica también a la otra, y después se ejecuta la comprobación.

## Risks / Trade-offs

- [Desfase entre las dos páginas con el tiempo] → La regla en el README, la comprobación con `diff` y el requisito "Paridad de contenido y estructura", que hace fallar la verificación de cualquier cambio futuro que toque solo una página.
- [Traducción poco natural o con términos técnicos imprecisos] → Edwin la revisa antes de publicar, y el glosario fija los términos repetidos.
- [El selector puede no caber en el encabezado en pantallas angostas] → Verificar a 360 px. Si no cabe, se mueve dentro del menú desplegable, sin cambiar el requisito.
- [Las redes guardan en caché la vista previa] → Revisar `/en/` con el Post Inspector de LinkedIn después de publicar.
- [Los cambios `mejorar-calidad-general` y `agregar-proyecto-cuadre` se aplican después de este] → Las tareas empiezan por verificar que los dos ya están aplicados. Si no lo están, no se continúa.

## Migration Plan

Se publica con un push. Las URL actuales no cambian, solo se agrega `/en/`. Para volver atrás, se revierte el commit.
