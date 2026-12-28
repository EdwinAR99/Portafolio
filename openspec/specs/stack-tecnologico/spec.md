# stack-tecnologico Specification

## Purpose

Mostrar con qué tecnologías trabaja Edwin, agrupadas por área y con las principales destacadas, para que un reclutador compruebe en segundos si su perfil encaja con una vacante.

## Requirements

### Requirement: Tecnologías por grupo
La sección de stack SHALL mostrar cuatro grupos con título, en este orden: Backend, Datos, Frontend y móvil, e Infraestructura y herramientas. Cada grupo SHALL contener solo las tecnologías indicadas en el escenario, en ese orden.

#### Scenario: Contenido de los grupos
- **WHEN** el visitante llega a la sección de stack
- **THEN** Backend muestra Java, Spring Boot, Node.js y Express
- **AND** Datos muestra PostgreSQL, MySQL y MongoDB
- **AND** Frontend y móvil muestra JavaScript, Angular, React y Kotlin
- **AND** Infraestructura y herramientas muestra OpenSpec, Docker, nginx, Keycloak, AWS y Git

#### Scenario: Versión en inglés
- **WHEN** el visitante abre la sección en /en/
- **THEN** los títulos de los grupos son Backend, Data, Frontend and mobile, e Infrastructure and tools
- **AND** los nombres de las tecnologías y su orden son los mismos que en español

### Requirement: Nombre visible de cada tecnología
Cada tecnología SHALL mostrarse con su nombre escrito como texto, sin depender de un logo para identificarla.

#### Scenario: Buscar una tecnología en la página
- **WHEN** un reclutador busca "PostgreSQL" con la búsqueda del navegador
- **THEN** encuentra la palabra en la sección de stack

### Requirement: Tecnologías destacadas
La sección SHALL destacar solo Java, Spring Boot, Node.js, PostgreSQL, MySQL, MongoDB, JavaScript y OpenSpec, y SHALL explicar con una frase visible qué significa el destacado. Las destacadas SHALL ir primero en su grupo y distinguirse por algo más que el color.

#### Scenario: Reconocer las principales
- **WHEN** el visitante mira cualquier grupo
- **THEN** las tecnologías destacadas aparecen antes que las demás y con un estilo distinto
- **AND** una frase de la sección explica que son las que Edwin mejor maneja

#### Scenario: Pantalla en blanco y negro
- **WHEN** el visitante ve la sección sin distinguir colores
- **THEN** sigue reconociendo las destacadas por el peso del texto y el relleno de la etiqueta

### Requirement: Sin niveles de dominio
La sección no SHALL mostrar porcentajes, barras, estrellas ni otra medida del nivel de dominio de una tecnología.

#### Scenario: Revisar la sección
- **WHEN** el visitante recorre los cuatro grupos
- **THEN** ve nombres de tecnologías, sin ninguna puntuación junto a ellos

### Requirement: Coherencia con Sobre mí
El texto de "Sobre mí" no SHALL nombrar bases de datos que no estén en el stack.

#### Scenario: Oracle
- **WHEN** el visitante lee "Sobre mí" en cualquiera de los dos idiomas
- **THEN** ve MySQL y PostgreSQL como bases de datos relacionales, y MongoDB como no relacional
- **AND** no ve Oracle en ninguna parte de la página

### Requirement: Distribución del stack
En pantallas de más de 900 px los grupos SHALL mostrarse en dos filas de dos. En pantallas de 900 px o menos SHALL apilarse en una columna, sin desplazamiento horizontal de la página.

#### Scenario: Escritorio
- **WHEN** el visitante abre la sección en una pantalla de más de 900 px de ancho
- **THEN** ve Backend y Datos en la primera fila, y los otros dos grupos en la segunda

#### Scenario: Móvil
- **WHEN** el visitante abre la sección en una pantalla de 360 px de ancho
- **THEN** ve los cuatro grupos en una columna y las etiquetas pasan a la línea siguiente cuando no caben
