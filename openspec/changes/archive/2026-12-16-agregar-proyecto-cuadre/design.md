# Design

## Context

La sección `#proyectos` ya existe y tiene tres tarjetas `.proyecto-card` dentro de `.proyectos-grid`, que usa `grid-template-columns: repeat(3, 1fr)` y pasa a `1fr` en 900 px o menos. Hay dos tipos de vista previa:

- `.proyecto-preview--scroll`: la captura de página completa de BeMyself.
- `[data-galeria]`: una `.galeria-principal` de 200 px de alto, con `object-fit: cover` anclado arriba a la izquierda, y una fila de botones `.galeria-mini` que llevan `data-src` y `data-alt`.

`iniciarGalerias()` en `scripts.js` arma la lista de capturas de cada galería desde sus `.galeria-mini`. Al pulsar una miniatura cambia la imagen principal, y el botón `[data-abrir-galeria]` de la tarjeta abre un único `<dialog id="visor">` compartido en la captura 0. `.visor-img` solo se limita con `max-width: 85vw` y `max-height: 82vh`, así que ya muestra completa una imagen vertical.

El problema: una captura de teléfono es vertical, con proporción cercana a 9:20. En `.galeria-principal` el recorte `cover` a 200 px de alto dejaría ver solo la barra superior de la app.

La motivación está en `proposal.md`, y los requisitos en `specs/proyectos/spec.md`.

## Goals / Non-Goals

**Goals:**

- Mostrar las 4 pantallas de Cuadre completas en la tarjeta, a una altura parecida a la de la tarjeta vecina.
- Reutilizar el visor y la forma de declarar capturas (`.galeria-mini` con `data-src` y `data-alt`), sin un segundo sistema de galería.
- Pasar a una cuadrícula 2x2 sin que se rompan la captura desplazable de BeMyself ni las galerías de SAB y Gestión Docente.

**Non-Goals:**

- Marcos de teléfono dibujados alrededor de las capturas. Las capturas ya tienen la barra de estado y la de navegación, y un marco ocupa ancho que no sobra en móvil.
- Generar las tarjetas desde datos. Con cuatro tarjetas, el HTML directo sigue siendo lo más simple.
- Corregir problemas de calidad del resto del sitio. Eso va en `mejorar-calidad-general`.

## Decisions

### Variante "móvil" de la galería, sin imagen principal

La tarjeta de Cuadre usa `.proyecto-preview.proyecto-preview--movil[data-galeria]` y contiene 4 botones `.galeria-mini`, con `data-src` y `data-alt` como en las demás galerías. Cada botón muestra su captura entera, no un recorte de 40 px. No hay `.galeria-principal`.

- En JS, `iniciarGalerias()` comprueba si la galería tiene imagen principal. Si la tiene, la miniatura cambia la principal, como hasta ahora. Si no la tiene, pulsar una captura abre el visor en el índice de esa captura. `capturasDe()` y el botón "Ver galería" no cambian.
- Alternativa descartada: usar la galería actual con imagen principal más alta para Cuadre. La tarjeta crecería mucho más que su vecina de fila, y solo se vería una pantalla a la vez.
- Alternativa descartada: un carrusel solo para Cuadre. Sería un segundo patrón de interacción y más código para algo que caben 4 imágenes en fila.

### Las capturas se escalan por altura, sin recortarse

En `.proyecto-preview--movil` las capturas van en fila con `display: flex`, centradas y con un hueco pequeño, sobre el mismo fondo oscuro de `.proyecto-preview`. Cada imagen usa `height: 100%`, `width: auto` y `object-fit: contain` dentro de un bloque de unos 250 px de alto, más o menos lo que mide la galería de SAB con sus miniaturas. Así las tarjetas de una fila quedan parejas. En pantallas angostas, cada botón tiene `flex: 1` y `min-width: 0`, y la imagen pasa a `width: 100%` con `height: auto`. Las 4 caben en el ancho de la tarjeta, aunque más pequeñas, y no hay desplazamiento horizontal.

- Cuentas para una tarjeta 2x2 de unos 560 px de ancho: las capturas tienen proporción 1:2,16, así que 4 × (250 / 2,16 ≈ 116 px) + 3 huecos ≈ 490 px. Caben con margen.

### Cuadrícula de dos columnas

`.proyectos-grid` pasa a `repeat(2, 1fr)`. El corte de 900 px y `align-items: stretch` no cambian. Las tarjetas son más anchas, pero las alturas de las vistas previas son fijas, así que la captura de BeMyself y las galerías se ven igual, solo más anchas.

- Alternativa descartada: 4 columnas, porque las capturas horizontales quedarían ilegibles. También se descartó 3 + 1 con Cuadre a todo el ancho, porque daría a entender que es el proyecto principal. Edwin eligió 2x2.

### Contenido de la tarjeta

| Elemento | Valor |
| --- | --- |
| Título | Cuadre |
| Contexto | `<span class="proyecto-contexto">Proyecto personal · 2026</span>`. Es texto, no un enlace, igual que en el trabajo de grado |
| Párrafo | App Android de finanzas personales: cuentas, gastos e ingresos, pagos programados con recordatorios, metas de ahorro y presupuestos. Funciona sin conexión y los datos quedan solo en el teléfono. Como no figura en la experiencia, puede nombrar el stack al final: JavaScript, Capacitor y Chart.js |
| Acciones | `<button data-abrir-galeria>` "Ver galería" y `<a href="https://github.com/EdwinAR99/cuadre" target="_blank" rel="noopener">` "Ver código", con ícono `fa-brands fa-github` |

"Ver código" usa el mismo estilo secundario que "Ir al sitio" de SAB. Así "Ver galería" queda como acción principal en todas las tarjetas con galería.

### Capturas

Edwin entregó 4 capturas en `assets/img/proyectos/cuadre/`. Son PNG de 780×1688 (proporción 1:2,16), todas en tema oscuro y del mismo dispositivo, y confirmó que muestran datos de prueba. Se convierten a WebP con unos 720 px de ancho y calidad cercana a 80. Ese ancho alcanza para que el visor (82 vh de alto) se vea nítido en una pantalla de 1080 px de alto, y mantiene cada archivo por debajo de unos 100 KB. El orden sigue la barra de navegación de la app:

| Original | Destino | `alt` |
| --- | --- | --- |
| `inicio-oscuro.png` | `01-inicio.webp` | Cuadre: inicio con el saldo total, las cuentas y el gráfico de ingresos frente a gastos del mes |
| `movimientos-oscuro.png` | `02-movimientos.webp` | Cuadre: lista de movimientos del mes agrupados por día, con búsqueda y filtros por tipo, cuenta y categoría |
| `presupuestos-oscuro.png` | `03-presupuestos.webp` | Cuadre: presupuestos activos con su avance de gasto y un presupuesto próximo |
| `reportes-oscuro.png` | `04-reportes.webp` | Cuadre: reporte del mes con ingresos, gastos, ahorro neto y gastos por categoría |

Los PNG originales se retiran de la carpeta después de la conversión y no se publican.

Con la proporción real, a 250 px de alto cada captura mide unos 116 px de ancho: 4 × 116 + 3 huecos ≈ 490 px, que caben en una tarjeta 2x2.

## Risks / Trade-offs

- [El botón flotante "+" de la app tapa una parte de cada captura] → Se acepta: es parte de la interfaz real, y no oculta nada que la tarjeta necesite mostrar.
- [En móviles muy angostos, de unos 360 px, cada captura mide unos 75 px de ancho y no se lee] → Se acepta: la vista previa solo da una idea de la app, y el visor muestra el detalle.
- [El cambio a 2 columnas alarga la sección en escritorio] → Se acepta: son dos filas en lugar de una fila y media, y la sección queda simétrica.
