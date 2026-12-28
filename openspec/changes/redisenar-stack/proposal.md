# Proposal

## Why

Edwin usa el portafolio para conseguir empleo, y la sección de stack muestra solo cinco logos sin nombre visible (Spring, Node.js, GitHub, PostgreSQL y MongoDB). Un reclutador que recorre rápido la página no encuentra ahí Java, JavaScript, MySQL, Docker ni Angular, aunque el resto del sitio los menciona.

## What Changes

- Reemplazar los cinco logos por cuatro grupos de etiquetas de texto: Backend, Datos, Frontend y móvil, e Infraestructura y herramientas.
- Destacar las ocho tecnologías que Edwin defiende con seguridad en una entrevista: Java, Spring Boot, Node.js, PostgreSQL, MySQL, MongoDB, JavaScript y OpenSpec.
- Agregar una frase corta que explique qué significa que una tecnología esté destacada.
- Quitar Oracle del párrafo de "Sobre mí", para que el sitio no contradiga al stack.
- Aplicar todo en la versión en español y en la versión en inglés.

Fuera de alcance:

- niveles, barras o porcentajes de dominio
- cambios en las etiquetas de la sección de experiencia
- borrar los archivos de `assets/img/logos/`, que dejan de usarse
- cambios en el CV, que está en Google Drive.

## Capabilities

### New Capabilities

- `stack-tecnologico`: qué tecnologías muestra el portafolio, cómo se agrupan, cuáles se destacan y cómo se presentan.

### Modified Capabilities
<!-- Ninguna: ninguna spec existente cubre el stack ni el texto de "Sobre mí". -->

## Impact

- `index.html` y `en/index.html`: contenido de `#skills` y una frase de `#sobremi`.
- `assets/css/styles.css`: estilos de los grupos y las etiquetas; se retiran los de los logos.
- No hay cambios en `scripts.js`, dependencias nuevas ni paso de build.
