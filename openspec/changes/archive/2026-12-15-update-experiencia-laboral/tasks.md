# Tasks

Los grupos 1 a 3 cambian `index.html` (sección `#experiencia`) reutilizando las clases existentes. El grupo 4 cambia `assets/css/styles.css`.

## 1. Entrada nueva

- [x] 1.1 Insertar como primer hijo de `.timeline` una entrada `timeline-item left`, con la misma estructura que las demás (dot, fecha con ícono de calendario, `h4`, `h5.empresa`, `hr`, `p`, `.tags`), y con este contenido. Verificar en el navegador que es la primera tarjeta y que está a la izquierda.
  - Fecha: `NOVIEMBRE 2026 - DICIEMBRE 2026`
  - Cargo: `Desarrollador Fullstack`
  - Empresa: `Equipo SAB | Makrosoft S.A.S.`
  - Párrafo (versión corta y menos técnica, ajustada tras la revisión del usuario): "Desarrollé nuevas funciones para una plataforma web, tanto en la parte visual como en el servidor. Construí un módulo para administrar usuarios y sus permisos, y logré que la consulta de más de 15.000 usuarios pasara de tardar más de 2 horas a unos 6 segundos. También preparé el ambiente de pruebas y ayudé a convertir el sistema en un producto adaptable a distintas entidades."
  - Tags: Angular, Spring Boot, Java 21, PostgreSQL, Keycloak, Docker, nginx

## 2. Entradas existentes

- [x] 2.1 Invertir el lado de las 4 entradas existentes: GSE pasa a `right`, Makrosoft Back/Tester a `left`, Monitor a `right` y Auxiliar a `left`. Verificar que las 5 tarjetas alternan izquierda/derecha empezando por la izquierda.
- [x] 2.2 Reemplazar el párrafo de Desarrollador Junior (GSE) por: "Me desempeñé como desarrollador backend con Node.js en un proyecto de cartera digital: creé funcionalidades nuevas y di soporte a código legacy con Node.js, Express y MongoDB, entre otras tecnologías. Apoyé el despliegue de entornos (QA, PRE, DEMO, PROD), la documentación de código, la gestión de microservicios, el consumo de servicios REST, la definición de requerimientos, Sockets, la mensajería con AWS y la ejecución de pruebas." Cambiar además el tag `Azure` por `AWS`. Verificar el texto y los tags en la tarjeta.
- [x] 2.3 Reemplazar el párrafo de Desarrollador Back / Tester (Makrosoft) por: "Me desempeñé como desarrollador back y tester: creé funcionalidades en Spring Boot y Keycloak aplicando código limpio, pruebas unitarias, DevOps y diferentes patrones de diseño. Además, diseñé y ejecuté pruebas funcionales sobre el sistema desplegado, siguiendo la metodología Scrum y documentando los procesos de forma constante." Verificar el texto en la tarjeta.
- [x] 2.4 Reemplazar el párrafo de Monitor de Control de Gestión y Acreditación por: "Realicé labores de oficina con control de documentos, revisando su calidad y corrigiéndolos, y apoyé la logística de diferentes eventos de la FIET. Además, ayudé a implementar formularios de Google para la recepción de trabajos de grado, con el fin de optimizar el proceso según la reglamentación." Corregir la empresa a `Coordinación de la FIET | Universidad del Cauca`. Verificar el texto en la tarjeta.
- [x] 2.5 En Auxiliar en Análisis de Requisitos: cambiar la fecha a `MARZO 2024 - JUNIO 2024`, el título a `Auxiliar en Análisis de Requisitos` y la empresa a `División de las TIC | Universidad del Cauca`. Reemplazar el párrafo por: "Apoyé labores de benchmarking para el desarrollo de un asistente virtual del nuevo portal web de la Universidad del Cauca, y planteé una primera versión de los requisitos para desarrollarlo con LangChain, junto a un prototipo." Verificar la fecha, las tildes y el texto en la tarjeta.

## 3. Verificación integral

- [x] 3.1 Abrir `index.html` en el navegador, en escritorio y en móvil (900 px o menos, donde la línea de tiempo se apila), y confirmar cada escenario de `specs/experiencia-laboral/spec.md`: orden, alternancia, formato uniforme sin listas, primera persona y pasado en los 5 párrafos (buscar que no queden "Se desempeñó", "Se prestó" ni "Desempeño labores"), fecha corregida, tildes y el tag AWS.

## 4. Fondos de Experiencia y Habilidades (agregado tras la revisión del usuario)

- [x] 4.1 En `assets/css/styles.css`, mover a `#experiencia` el fondo de imagen con filtro rojo y efecto fijo que tenía `.contenedor-skills`, y cambiar la línea central de la línea de tiempo a blanco semitransparente para que combine con el rojo. Verificar en el navegador que las tarjetas se leen bien sobre la imagen.
- [x] 4.2 En pantallas de 900 px o menos, hacer que el fondo de `#experiencia` se desplace con la página en lugar de quedar fijo. Verificar en vista móvil que la imagen no se ve ampliada.
- [x] 4.3 Cambiar el fondo de `.contenedor-skills` a `#f0f4f8` y reemplazar la sombra de las tarjetas de logos, que usaba una variable no definida (`--secondary-shadow`), por `rgba(66, 91, 132, 0.2)`. Verificar que las tarjetas se distinguen del fondo.

## Workflow follow-up

- Hacer commit del cambio junto con la actualización pendiente de "Sobre mí", o por separado, según prefiera el usuario.
- Archivar el cambio después de revisarlo.
