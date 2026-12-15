# Proposal

## Why

La sección `#proyectos` del portafolio hoy es un placeholder "404 - AÚN NO HE SUBIDO PROYECTOS", así que un reclutador no ve ningún trabajo concreto más allá de la línea de tiempo. Hay tres proyectos listos para mostrar (dos en producción y el trabajo de grado), y la sección es el hueco más visible del sitio.

## What Changes

- Reemplazar el placeholder 404 de `#proyectos` por una sección "Proyectos" con tres tarjetas: BeMyself, SAB y Sistema de Gestión Docente (trabajo de grado).
- Todas las tarjetas comparten la misma estructura: bloque de medios, título, línea de contexto, un párrafo y acciones.
- Las tarjetas no repiten lo que ya cuenta la sección de experiencia (cargo, periodo, funciones, logros ni tags): el párrafo describe el producto y la línea de contexto enlaza a la entrada de experiencia correspondiente (BeMyself → GSE; SAB → Makrosoft, dos entradas). El trabajo de grado, que no está en la experiencia, se identifica como tal.
- El bloque de medios admite dos formas:
  - **Captura con scroll**: una captura de página completa que se desplaza al pasar el mouse, simulando recorrer el sitio (BeMyself).
  - **Galería**: varias capturas con imagen principal, miniaturas y visor ampliado (SAB, con datos de prueba, y el trabajo de grado).
- Las acciones varían por tarjeta: "Ver sitio" (BeMyself), "Ver galería" e "Ir al sitio" como enlace secundario (SAB), y solo "Ver galería" (trabajo de grado).
- Ninguna tarjeta muestra enlace a código: los tres repositorios son privados.
- Se agregan anclas a las entradas de experiencia enlazadas, sin cambiar su contenido.
- Se agregan las imágenes de los proyectos en `assets/img/proyectos/` y el primer comportamiento interactivo de la página (galería y visor) en JavaScript sin librerías.
- Se elimina el bloque HTML comentado antiguo de proyectos dentro de `#proyectos`.

Fuera de alcance: incrustar los sitios en vivo (iframe), agregar más de tres proyectos, filtros o categorías, y cambios en otras secciones.

## Capabilities

### New Capabilities

- `proyectos`: cómo el portafolio presenta los proyectos realizados: estructura de las tarjetas, formas de vista previa (captura con scroll o galería), relación con la sección de experiencia, acciones disponibles y comportamiento responsive de la sección.

### Modified Capabilities
<!-- Ninguna: la línea de tiempo de experiencia-laboral no cambia sus requisitos. -->

## Impact

- `index.html`: contenido de la sección `#proyectos` y atributos `id` en tres entradas de `#experiencia`.
- `assets/css/styles.css`: estilos nuevos para tarjetas, captura con scroll, galería y visor; se retiran los estilos del placeholder 404 (`.conten*`) si ya no se usan.
- `assets/js/scripts.js`: lógica de galería y visor ampliado.
- `assets/img/proyectos/`: capturas de los tres proyectos convertidas a WebP; `404.png` puede quedar sin uso.
- Sin dependencias nuevas ni paso de build.
