# Proposal

## Why

La sección de proyectos solo muestra trabajo hecho en empleos o en la universidad, y todos esos repositorios son privados. Cuadre es una app Android personal, publicada en un repositorio público y con lanzamientos activos, así que es el único proyecto en el que un reclutador puede revisar el código. Hoy la spec impide mostrarlo: fija exactamente tres tarjetas y prohíbe los enlaces a código.

## What Changes

- Agregar una cuarta tarjeta, "Cuadre", al final de la sección, después de Sistema de Gestión Docente.
- La línea de contexto de Cuadre dice "Proyecto personal · 2026" y no tiene enlace. La sección de experiencia no cambia.
- El párrafo describe el producto: una app Android de finanzas personales para llevar cuentas, gastos e ingresos, pagos programados con recordatorios, metas de ahorro y presupuestos, que funciona sin conexión y guarda los datos solo en el teléfono.
- La vista previa de Cuadre muestra sus 4 capturas verticales de teléfono, una al lado de otra y completas, sin recorte. Al pulsar una, se abre el visor ampliado en esa captura.
- Acciones de Cuadre: "Ver galería" y "Ver código", que abre <https://github.com/EdwinAR99/cuadre> en una pestaña nueva. No hay enlace de descarga del APK.
- **BREAKING (spec)**: se elimina la prohibición general de enlaces a código. Solo la tarjeta de Cuadre lo muestra, porque las demás siguen teniendo repositorios privados.
- **BREAKING (layout)**: en pantallas anchas la cuadrícula pasa de tres columnas a dos, con las cuatro tarjetas en 2x2. En pantallas de 900 px o menos sigue habiendo una sola columna.
- Las capturas se agregan en `assets/img/proyectos/cuadre/` en formato WebP, con datos de ejemplo y sin finanzas reales.

Fuera de alcance:

- descarga del APK
- cambios en la sección de experiencia
- traducción a otros idiomas
- otras correcciones de calidad, que se tratan en `mejorar-calidad-general`.

## Capabilities

### New Capabilities
<!-- Ninguna. -->

### Modified Capabilities

- `proyectos`: pasa de tres a cuatro tarjetas. La línea de contexto admite proyectos personales sin enlace. La galería admite capturas verticales de teléfono. Las acciones permiten "Ver código" en Cuadre. La cuadrícula ancha pasa a 2x2. La regla de capturas sin datos de terceros se extiende a los datos financieros reales.

## Impact

- `index.html`: nueva tarjeta de Cuadre al final de `#proyectos`.
- `assets/css/styles.css`: la cuadrícula `.proyectos-grid` pasa a 2 columnas, y se agregan estilos para la galería y el visor con capturas verticales.
- `assets/js/scripts.js`: se reutilizan la galería y el visor existentes. Solo se agrega abrir el visor en la captura pulsada.
- `assets/img/proyectos/cuadre/`: 4 capturas nuevas en WebP, aportadas por Edwin.
- No hay dependencias nuevas ni paso de build.
