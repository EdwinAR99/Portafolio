# Spec Delta

## ADDED Requirements

### Requirement: Portafolio nombrado en la portada
La portada SHALL mostrar como texto visible que el sitio es el portafolio de Edwin, junto a su nombre completo.

#### Scenario: Portada en español
- **WHEN** el visitante abre <https://edwinar99.github.io/Portafolio/>
- **THEN** lee "Bienvenidos a mi portafolio" encima del título con "Edwin Adrada Ruiz"

#### Scenario: Portada en inglés
- **WHEN** el visitante abre <https://edwinar99.github.io/Portafolio/en/>
- **THEN** lee "Welcome to my portfolio" encima del título con "Edwin Adrada Ruiz"

### Requirement: Datos estructurados del perfil
Cada versión SHALL declarar datos estructurados que identifiquen la página como el perfil de Edwin Adrada Ruiz, con su nombre, su cargo, su foto y sus perfiles de GitHub y LinkedIn. Los datos SHALL coincidir con lo que muestra la página y no SHALL incluir correo ni teléfono.

#### Scenario: Validar los datos
- **WHEN** se analiza cualquiera de las dos páginas con un validador de datos estructurados
- **THEN** reconoce una página de perfil cuya persona es "Edwin Adrada Ruiz", sin errores
- **AND** los enlaces a GitHub y LinkedIn son los mismos del encabezado

### Requirement: Mapa del sitio
El sitio SHALL publicar un mapa para buscadores en <https://edwinar99.github.io/Portafolio/sitemap.xml> con las direcciones canónicas de las dos versiones y ninguna otra.

#### Scenario: Buscador lee el mapa
- **WHEN** un buscador solicita el mapa del sitio
- **THEN** recibe un XML válido con <https://edwinar99.github.io/Portafolio/> y <https://edwinar99.github.io/Portafolio/en/>

### Requirement: Indexación permitida
Ninguna de las dos versiones SHALL impedir que los buscadores la indexen.

#### Scenario: Revisar una página
- **WHEN** se revisa cualquiera de las dos páginas publicadas
- **THEN** responde correctamente en su dirección canónica y no declara `noindex`

## MODIFIED Requirements

### Requirement: Título de la página
El título de la página SHALL ser "Edwin Adrada Ruiz | Portafolio · Desarrollador Backend" y, en la versión en inglés, "Edwin Adrada Ruiz | Portfolio · Backend Developer". La vista previa al compartir SHALL usar el mismo título.

#### Scenario: Pestaña del navegador
- **WHEN** el visitante tiene el portafolio abierto en una pestaña
- **THEN** la pestaña y el historial muestran "Edwin Adrada Ruiz | Portafolio · Desarrollador Backend"

#### Scenario: Versión en inglés
- **WHEN** el visitante tiene abierta la versión en inglés
- **THEN** la pestaña muestra "Edwin Adrada Ruiz | Portfolio · Backend Developer"
