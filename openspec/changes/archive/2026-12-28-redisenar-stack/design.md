# Design

## Context

`#skills` contiene hoy un `.skill` con cinco `<img class="icon icon-card">` de 12 rem. La motivación está en `proposal.md` y los requisitos en `specs/stack-tecnologico/spec.md`.

El corte móvil de la hoja de estilos usa `#contenedor-skills`, pero `contenedor-skills` es una clase, así que esa regla nunca se aplica.

Cada cambio se hace en las dos páginas, y la comprobación de paridad del README compara `id`, `class`, `src` y `href`.

## Goals / Non-Goals

**Goals:**

- Que la sección se lea de un vistazo y conserve el lenguaje visual del sitio.
- Usar solo HTML y CSS.

**Non-Goals:**

- Generar el stack desde datos: con 17 etiquetas, el HTML directo es más simple.
- Filtrar proyectos o experiencia por tecnología.

## Decisions

### Etiquetas de texto, sin logos

Faltan los logos de Angular, React, Express, Kotlin, Docker, nginx, Keycloak, AWS y OpenSpec, y los existentes tienen estilos y pesos muy distintos (`mysql.png` pesa 270 KB). El texto se lee más rápido, se puede buscar y no agrega descargas.

- Alternativa descartada: logo con nombre. Habría que conseguir nueve logos y unificar los demás para aportar poca información nueva.

### Estructura

```html
<p class="stack-nota">Destacadas: las tecnologías que mejor manejo.</p>
<div class="stack-grid">
  <div class="stack-grupo">
    <h3>Backend</h3>
    <ul class="stack-lista">
      <li class="principal"><strong>Java</strong></li>
      <li>Express</li>
    </ul>
  </div>
</div>
```

La nota en inglés dice "Highlighted: the technologies I know best." El `<h3>` respeta el orden de títulos que pide la spec `accesibilidad`, y la lista permite que un lector de pantalla anuncie cuántas tecnologías hay.

### Destacado con relleno y peso

Las destacadas llevan fondo `#111135`, texto blanco y peso 600. Las demás llevan fondo blanco, borde y texto `#111135`. Son colores que el sitio ya usa y tienen contraste alto.

- Alternativa descartada: rellenar con el rosa `#ff4080`. El texto blanco pequeño sobre ese rosa no alcanza el contraste 4,5:1.

### Cuadrícula

`.stack-grid` usa `repeat(2, 1fr)` con `--max-width`, y pasa a `1fr` dentro del `@media (max-width: 900px)` existente. Cada grupo es una tarjeta blanca con la sombra que hoy tiene `.icon-card`. Las etiquetas usan `flex-wrap`.

Se retiran las reglas `.contenedor-skills .skill …`, y la regla móvil pasa a `.contenedor-skills`. Su relleno vertical móvil es de 80 px, no los 50 px de la regla que nunca se aplicaba: con 50 px el encabezado fijo tapa el título al llegar desde el menú.

## Risks / Trade-offs

- [Ocho destacadas de 17 pueden diluir el énfasis] → Van primero en su grupo y con relleno sólido. Si aun así no se nota, se reduce la lista en otro cambio.
- [El CV puede seguir mencionando Oracle] → Se le recuerda a Edwin en las tareas de seguimiento; el archivo está fuera del repositorio.
