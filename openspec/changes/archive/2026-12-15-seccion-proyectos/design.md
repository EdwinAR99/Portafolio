# Design

## Context

El sitio es una sola página estática (`index.html`, `assets/css/styles.css`, `assets/js/scripts.js`) publicada en GitHub Pages, sin paso de build ni dependencias aparte de Font Awesome por CDN. `scripts.js` se carga en el `<head>` sin `defer` y su lógica arranca en `DOMContentLoaded`. Las tarjetas de experiencia (`.timeline-content`) ya definen el lenguaje visual (fecha, título, empresa, párrafo, tags) y el corte responsive del sitio es 900 px. `#proyectos` hoy solo contiene el placeholder 404 (`.conten*`, líneas 564-630 de `styles.css`). Requisitos en `specs/proyectos/spec.md`; motivación en `proposal.md`.

## Goals / Non-Goals

**Goals:**

- Una sola estructura de tarjeta con un bloque de vista previa intercambiable (captura desplazable o galería).
- Galería y visor en JavaScript sin librerías, reutilizables por cualquier tarjeta con galería.
- Que agregar un cuarto proyecto en el futuro sea copiar una tarjeta y sus imágenes, sin tocar JS ni CSS.

**Non-Goals:**

- Generar las tarjetas desde un JSON o plantilla: con tres proyectos el HTML directo es más simple.
- Automatizar la toma de capturas.
- Corregir otros detalles de `scripts.js` (por ejemplo, `seleccionar` está definida dos veces).

## Decisions

### Captura estática en lugar de iframe

La vista previa de BeMyself es una imagen de página completa, no el sitio incrustado.

- Alternativa descartada: `<iframe>` del sitio real. Carga el sitio completo dentro del portafolio, puede bloquearse por `X-Frame-Options`/CSP, se rompe si el sitio cae y en móvil se ve diminuto.

### Desplazamiento de la captura solo con CSS

La imagen ocupa un contenedor de altura fija con `object-fit: cover` y `object-position: top`; como la captura es más alta que ancha, queda ajustada al ancho y recortada por abajo. En `:hover` pasa a `object-position: bottom` con una `transition` larga (unos 4-6 s), y vuelve al soltar. No necesita JS ni conocer la altura de la imagen.

- Alternativa: `transform: translateY(...)`, que exige calcular la altura real de la imagen desde JS.
- Alternativa: animar `background-position` con la captura como fondo. Funciona igual, pero pierde el `alt` de la imagen.
- En táctiles (`@media (hover: none)`) no hay animación y se ve la parte superior.

### Las tarjetas no repiten la línea de tiempo

Lo que ya cuenta la sección de experiencia (cargo, periodo, funciones, logros y stack) no se vuelve a escribir en las tarjetas. Cada tarjeta habla del **producto** y enlaza a la experiencia para el detalle del trabajo de Edwin:

| Proyecto | Línea de contexto | Enlaza a | Párrafo (sobre el producto) |
| --- | --- | --- | --- |
| BeMyself | Gestión de Seguridad Electrónica S.A. | entrada "Desarrollador Junior" (GSE) | qué es BeMyself y para quién |
| SAB | Makrosoft S.A.S. | entradas "Desarrollador Fullstack" y "Desarrollador Back / Tester" | Sistema de Adquisición de Bienes: solicitud de productos, cotizaciones masivas y evaluación de ofertas por calidad y precio |
| Sistema de Gestión Docente | Trabajo de grado · Universidad del Cauca · 2025 | — (no está en la experiencia) | sistema de la FIET para calendario académico, actividades, necesidades por plan de estudio, estadísticas y evaluación docente |

- La línea de contexto es un enlace a la entrada de la línea de tiempo (anclas `id` nuevas en esas entradas); para SAB enlaza a la entrada más reciente, y el párrafo menciona que el trabajo abarcó dos etapas.
- **Sin tags en las tarjetas**: el stack ya está en la experiencia, y mantener tags solo en el trabajo de grado rompería la estructura uniforme. Las tecnologías principales del trabajo de grado se nombran dentro de su párrafo.
- Alternativa descartada: repetir rol, periodo y tags en cada tarjeta. Duplica contenido que hay que mantener en dos sitios.

### Galería: imagen principal + miniaturas

Cada galería es un contenedor con `data-galeria` que agrupa sus imágenes. Una imagen principal y una fila de miniaturas (botones); al pulsar una miniatura cambia `src` y `alt` de la principal y marca la miniatura activa.

- Alternativa descartada: carrusel con flechas y autoavance. Más código, peor en móvil, y el autoavance distrae.

### Un único visor ampliado compartido

Un solo elemento de visor en el `<body>` (oculto por defecto), que "Ver galería" llena con las imágenes de la tarjeta correspondiente. Se usa `<dialog>` nativo con `showModal()`: trae el cierre con Escape, el bloqueo del fondo y la gestión de foco. El cierre al hacer clic fuera se detecta comparando el destino del clic con el propio `<dialog>`.

- Alternativa: un `div` con `position: fixed` y manejo manual de foco y Escape. Más código y más fácil de dejar inaccesible.

### Acciones y enlaces

- BeMyself: "Ver sitio" → <https://bemyself.com/>
- SAB: "Ver galería" y enlace secundario "Ir al sitio" → <https://sab-angular_app_4201.docxflow.com:8343/sab/login>
- Sistema de Gestión Docente: solo "Ver galería".
- Ninguna tarjeta tiene "Código": los repositorios de los tres proyectos son privados.

### Estilos alineados con experiencia

Las tarjetas reutilizan colores, radios y tipografía de `.timeline-content`, con clases propias (`.proyecto-card`, `.proyecto-preview`...) para no acoplar las dos secciones. Rejilla con `grid-template-columns: repeat(3, 1fr)` que pasa a una columna dentro del `@media (max-width: 900px)` existente.

### Imágenes

Los originales ya están en `assets/img/proyectos/` como PNG de ~1900 px de ancho: `BeMyself.png` (1900x8361, 8,4 MB), `SAB 1-4.png` y `Trabajo de grado 1-3.png`. Se convierten a WebP de ~1200 px de ancho en `assets/img/proyectos/<proyecto>/` con nombres sin espacios (`bemyself/pagina.webp`, `sab/01-perfil.webp`, `gestion-docente/01-inicio.webp`...), con `loading="lazy"`; los PNG originales no se publican. La captura de BeMyself debe quedar por debajo de ~500 KB.

Galería de SAB: perfil, gestión de usuarios, gestión de roles y login. Galería del trabajo de grado: login, inicio y detalle del plan de estudio.

### Limpieza del placeholder

Se eliminan del HTML el bloque 404 y el bloque comentado antiguo de proyectos, y de `styles.css` las reglas `#proyectos .conten*`. `404.png` queda sin uso y se puede borrar.

## Risks / Trade-offs

- [Las capturas se desactualizan cuando cambian BeMyself o SAB] → Aceptado; se retoman si el cambio es visible. Las rutas por proyecto facilitan reemplazarlas.
- [Capturas con datos de terceros] → En `SAB 2.png` se ocultaron los nombres de pila y la parte local de los correos de terceros; se aceptan apellidos sueltos y usuarios ficticios (requisito "Capturas sin datos completos de terceros"). Las demás capturas solo muestran datos de Edwin.
- [El enlace de SAB usa un subdominio con guion bajo y el puerto 8343] → Puede fallar en redes que bloquean puertos no estándar o si el entorno se apaga; por eso es una acción secundaria y la galería no depende de él.
- [Peso de la página] → WebP, `loading="lazy"` y miniaturas pequeñas; el visor carga la imagen grande solo al abrirse.
- [`<dialog>` en navegadores antiguos] → Soporte amplio en navegadores actuales; aceptado para un portafolio.
- [El script se carga en `<head>` sin `defer`] → La lógica nueva se registra dentro del `DOMContentLoaded` existente.

## Open Questions

- Redacción final de los tres párrafos: qué es BeMyself en una frase y qué tecnologías nombrar en el del trabajo de grado. No cambian la estructura.
- Si Edwin quiere que su correo de Makrosoft se vea en las capturas de SAB (aparece en el perfil y en la gestión de roles).
