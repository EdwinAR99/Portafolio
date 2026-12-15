# experiencia-laboral Specification

## Purpose
Mostrar en el portafolio la trayectoria laboral de Edwin como una línea de tiempo coherente y fácil de escanear, para que un reclutador vea en segundos los cargos, empresas, fechas y tecnologías.

## Requirements

### Requirement: Orden cronológico inverso
La línea de tiempo SHALL mostrar las entradas ordenadas por fecha de inicio, de la más reciente a la más antigua.

#### Scenario: Cargo más reciente primero
- **WHEN** el visitante abre la sección de experiencia
- **THEN** la primera entrada es "Desarrollador Fullstack" en "Equipo SAB | Makrosoft S.A.S." con fecha NOVIEMBRE 2026 - DICIEMBRE 2026
- **AND** le siguen, en orden: Desarrollador Junior (Gestión de Seguridad Electrónica S.A.), Desarrollador Back / Tester (Makrosoft S.A.S.), Monitor de Control de Gestión y Acreditación, y Auxiliar en Análisis de Requisitos

### Requirement: Lados alternados
En escritorio, las entradas SHALL alternar de lado en la línea de tiempo, empezando por la izquierda.

#### Scenario: Alternancia con la entrada nueva
- **WHEN** el visitante ve la línea de tiempo en una pantalla ancha
- **THEN** las entradas 1, 3 y 5 aparecen a la izquierda, y las entradas 2 y 4 a la derecha

### Requirement: Formato uniforme de tarjeta
Cada entrada SHALL tener la misma estructura: fecha, cargo, empresa, un solo párrafo de descripción y una lista de tags. Ninguna tarjeta SHALL incluir listas de viñetas ni bloques adicionales.

#### Scenario: Tarjeta nueva con el mismo formato
- **WHEN** el visitante ve la entrada de Desarrollador Fullstack
- **THEN** ve un único párrafo que resume funciones y logros, incluida la optimización del listado de usuarios de más de 2 horas a unos 6 segundos
- **AND** ve los tags Angular, Spring Boot, Java 21, PostgreSQL, Keycloak, Docker y nginx
- **AND** no ve una lista separada de logros

### Requirement: Redacción en primera persona y en pasado
El párrafo de cada entrada SHALL estar escrito en primera persona del singular y en tiempo pasado.

#### Scenario: Sin forma impersonal ni presente
- **WHEN** el visitante lee cualquier párrafo de la línea de tiempo
- **THEN** los verbos principales están en primera persona y en pasado (por ejemplo "Desarrollé", "Me desempeñé", "Apoyé")
- **AND** no aparecen formas como "Se desempeñó", "Se prestó" o "Desempeño labores"

### Requirement: Datos de cada entrada correctos
Las fechas, títulos, empresas y tags SHALL coincidir con la trayectoria real, con ortografía correcta y tags consistentes con la descripción.

#### Scenario: Fecha de Auxiliar corregida
- **WHEN** el visitante ve la entrada de Auxiliar en Análisis de Requisitos
- **THEN** la fecha es MARZO 2024 - JUNIO 2024

#### Scenario: Tildes en títulos y empresas
- **WHEN** el visitante lee los títulos y empresas
- **THEN** aparecen escritos "Análisis", "Coordinación" y "División", con tilde

#### Scenario: Tag de nube coherente con el texto
- **WHEN** el visitante ve la entrada de Gestión de Seguridad Electrónica S.A.
- **THEN** los tags incluyen "AWS" y no "Azure"

### Requirement: Fondo destacado de la sección
La sección de experiencia SHALL mostrar de fondo la imagen con filtro rojo del sitio. En pantallas anchas la imagen SHALL quedar fija al desplazarse; en pantallas de 900 px o menos SHALL desplazarse con la página.

#### Scenario: Fondo fijo en escritorio
- **WHEN** el visitante se desplaza por la sección en una pantalla ancha
- **THEN** la imagen de fondo queda fija mientras las tarjetas se mueven

#### Scenario: Fondo normal en móvil
- **WHEN** el visitante ve la sección en una pantalla de 900 px o menos
- **THEN** la imagen de fondo se desplaza con la página y no se ve ampliada
