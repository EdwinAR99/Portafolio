# Proposal

## Why

La sección de experiencia laboral del portafolio no incluye el último cargo (Desarrollador Fullstack en Makrosoft, noviembre a diciembre de 2026). Además, tiene una fecha incorrecta y las tarjetas mezclan primera persona, forma impersonal y presente, lo que le resta coherencia frente a un reclutador.

## What Changes

- Agregar una entrada nueva en el primer lugar de la línea de tiempo: **Desarrollador Fullstack**, *Equipo SAB | Makrosoft S.A.S.*, NOVIEMBRE 2026 - DICIEMBRE 2026. Lleva un solo párrafo que resume funciones y logros (incluida la optimización del listado de usuarios: de más de 2 horas a unos 6 segundos) y los tags Angular, Spring Boot, Java 21, PostgreSQL, Keycloak, Docker y nginx.
- Mantener la entrada anterior de Makrosoft (Desarrollador Back / Tester) como una entrada separada.
- Reescribir los párrafos de las cuatro entradas existentes en primera persona y en pasado.
- Corregir la fecha de "Auxiliar en Análisis de Requisitos": MARZO 2024 - JUNIO 2024 (antes decía JUNIO 2025).
- Corregir las tildes en títulos y empresas: "Análisis", "Coordinación", "División".
- En la entrada de Gestión de Seguridad Electrónica, cambiar el tag "Azure" por "AWS" para que coincida con el texto (mensajería con AWS).
- Invertir el lado (izquierda/derecha) de las entradas existentes para que la línea de tiempo siga alternando con la nueva entrada arriba.
- Intercambiar los fondos (agregado tras la revisión): Experiencia pasa a tener la imagen con filtro rojo y efecto fijo que tenía Habilidades, y Habilidades queda con un fondo claro que combina con el azul del sitio.

Fuera de alcance:
- Listas de logros dentro de las tarjetas. Todas las tarjetas mantienen el mismo formato de un solo párrafo.
- Cambios en la sección de habilidades (`#skills`). Angular, Keycloak y Docker no se agregan ahí.
- Cambios en "Sobre mí". La cifra de 3 años de experiencia se mantiene.

## Capabilities

### New Capabilities
- `experiencia-laboral`: contenido y presentación de la línea de tiempo de experiencia laboral del portafolio: orden, formato de cada tarjeta y estilo de redacción.

### Modified Capabilities
<!-- Ninguna: el proyecto aún no tiene specs. -->

## Impact

- `index.html`: sección `#experiencia`. Se reutilizan las clases existentes `timeline-item`, `left` y `right`, `timeline-content` y `tags`.
- `assets/css/styles.css`: fondos de `#experiencia` y `.contenedor-skills`, color de la línea central de la línea de tiempo y sombra de las tarjetas de logos. No hay cambios de JS.
