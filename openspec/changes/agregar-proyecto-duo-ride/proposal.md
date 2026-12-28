# Proposal

## Why

Dúo Ride es la app móvil en la que Edwin trabaja ahora: un intercomunicador para moto entre dos teléfonos Android, con código público y versiones publicadas. Mostrarla le da a un reclutador un segundo proyecto cuyo código puede revisar y respalda Kotlin en su perfil, pero hoy la spec fija exactamente cuatro tarjetas.

## What Changes

- Agregar una quinta tarjeta, "Dúo Ride", al final de la sección, después de Cuadre.
- En pantallas anchas, la tarjeta ocupa toda la tercera fila, con la vista previa a un lado y el texto al otro. En pantallas de 900 px o menos se ve como las demás.
- La línea de contexto dice "Proyecto personal · 2026", sin enlace. La sección de experiencia no cambia.
- La vista previa muestra 4 capturas verticales en español: inicio, sesión conectada, música compartida y modo domicilios. Cada una abre el visor en esa pantalla.
- Acciones: "Ver galería" y "Ver código", que abre <https://github.com/EdwinAR99/duo-ride> en una pestaña nueva.
- **BREAKING (spec)**: Cuadre deja de ser la única tarjeta con enlace a código.
- Aplicar todo en la versión en español y en la versión en inglés, con las mismas capturas.

Fuera de alcance:

- descarga del APK desde el portafolio; se consigue en el repositorio
- cambios en el orden o el contenido de las otras cuatro tarjetas
- cambios en el repositorio de Dúo Ride.

## Capabilities

### New Capabilities
<!-- Ninguna. -->

### Modified Capabilities

- `proyectos`: pasa de cuatro a cinco tarjetas. La línea de contexto, las acciones, la vista previa con capturas de teléfono y la distribución incluyen a Dúo Ride.

## Impact

- `index.html` y `en/index.html`: nueva tarjeta al final de `#proyectos`.
- `assets/css/styles.css`: variante de tarjeta a todo el ancho.
- `assets/img/proyectos/duo-ride/`: 4 capturas nuevas en WebP, tomadas del repositorio de Dúo Ride.
- `assets/js/scripts.js`: sin cambios; la galería y el visor ya admiten capturas de teléfono.
