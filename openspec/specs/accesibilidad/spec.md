# accesibilidad Specification

## Purpose
Que el portafolio se pueda leer y recorrer con zoom, con lector de pantalla y con teclado, para que ningún visitante quede fuera por la forma en que navega.

## Requirements

### Requirement: Zoom permitido
El sitio SHALL permitir que el visitante amplíe la página con el gesto de pellizcar o con el zoom del navegador. Ninguna configuración de la página SHALL bloquear ni limitar el zoom.

#### Scenario: Ampliar en el móvil
- **WHEN** el visitante pellizca para ampliar en un teléfono
- **THEN** la página se amplía

### Requirement: Textos alternativos
Cada imagen con contenido SHALL tener un texto alternativo que describa lo que muestra. Las imágenes y los íconos decorativos SHALL quedar ocultos para los lectores de pantalla.

#### Scenario: Foto de perfil
- **WHEN** un lector de pantalla llega a la foto de la sección "Sobre mí"
- **THEN** anuncia que es una foto de Edwin Adrada Ruiz

#### Scenario: Ícono decorativo junto a un texto
- **WHEN** un lector de pantalla lee la fecha de una entrada de experiencia
- **THEN** anuncia solo la fecha, sin describir el ícono de calendario

### Requirement: Enlaces y botones con nombre accesible
Todo enlace o botón que solo muestre un ícono SHALL tener un nombre accesible que diga a dónde lleva o qué hace.

#### Scenario: Redes sociales
- **WHEN** un lector de pantalla llega a los íconos de redes del encabezado o del pie
- **THEN** anuncia "GitHub" y "LinkedIn" como enlaces

#### Scenario: Botón del menú en el móvil
- **WHEN** un lector de pantalla llega al botón de las tres rayas del menú
- **THEN** lo anuncia como un botón para abrir el menú de navegación

### Requirement: Estructura de títulos y regiones
La página SHALL tener un único título principal (nivel 1), con el nombre de Edwin. Cada sección SHALL comenzar con un título de nivel 2, y sus subtítulos SHALL usar niveles inferiores sin saltarse ninguno. El contenido de las secciones SHALL estar dentro de una región principal, separada del encabezado y del pie.

#### Scenario: Recorrer por títulos
- **WHEN** un visitante con lector de pantalla lista los títulos de la página
- **THEN** encuentra un solo título de nivel 1 con el nombre de Edwin
- **AND** encuentra un título de nivel 2 por cada sección, con el texto que hoy muestra cada una: Sobre mí, Experiencia laboral, Stack tecnológico, Proyectos y Contacta conmigo

#### Scenario: Saltar a la región principal
- **WHEN** un visitante con lector de pantalla pide ir a la región principal
- **THEN** llega al contenido de las secciones sin pasar por el menú

### Requirement: Navegación con teclado
Todos los enlaces, botones y campos SHALL poder alcanzarse y usarse con el teclado, en el orden en que aparecen, y el elemento que tiene el foco SHALL verse resaltado.

#### Scenario: Recorrer con Tab
- **WHEN** el visitante recorre la página con la tecla Tab
- **THEN** pasa por el menú, los enlaces, los botones de las tarjetas y los campos del formulario en orden de lectura
- **AND** siempre ve qué elemento tiene el foco
