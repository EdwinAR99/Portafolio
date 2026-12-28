# Tasks

## 1. Contenido

- [x] 1.1 Reemplazar en `index.html` el bloque `.skill` por la nota y los cuatro grupos, con el contenido y el orden de `specs/stack-tecnologico/spec.md`. Verificar que hay 17 tecnologías, que solo las 8 indicadas llevan `principal` y que van primero en su grupo.
- [x] 1.2 Hacer lo mismo en `en/index.html`, con la nota y los títulos en inglés. Verificar que los nombres y el orden de las tecnologías coinciden con la versión en español.
- [x] 1.3 Quitar Oracle de "Sobre mí" en las dos páginas y ajustar la enumeración ("MySQL y PostgreSQL", "MySQL and PostgreSQL"). Verificar con `grep -n Oracle index.html en/index.html` que no hay resultados.

## 2. Estilos

- [x] 2.1 Agregar los estilos de `.stack-nota`, `.stack-grid`, `.stack-grupo` y `.stack-lista`, y retirar los de `.contenedor-skills .skill`. Verificar en escritorio que los grupos quedan en 2x2 y que las destacadas se distinguen también en escala de grises.
- [x] 2.2 Pasar `.stack-grid` a una columna en 900 px o menos y corregir el selector `#contenedor-skills` por `.contenedor-skills`. Verificar a 900 px y a 360 px que no hay desplazamiento horizontal.
- [x] 2.3 Actualizar el `?v=` de `styles.css` en las dos páginas. Verificar en una recarga que se aplican los estilos nuevos.

## 3. Revisión final

- [x] 3.1 Ejecutar la comprobación de paridad del README. Verificar que solo aparecen las diferencias admitidas.
- [x] 3.2 Recorrer cada escenario de la spec en las dos páginas, en escritorio y en móvil. Verificar que todos se cumplen y que la consola no muestra errores.

## Workflow follow-up

- Edwin revisa si su CV menciona Oracle y decide si lo quita.
- Archivar el cambio cuando esté publicado y revisado.
