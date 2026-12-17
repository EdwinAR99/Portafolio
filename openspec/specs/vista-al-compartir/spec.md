# vista-al-compartir Specification

## Purpose
Que el portafolio se identifique bien fuera de la propia página (en la pestaña del navegador, en buscadores y al compartir el enlace), para que quien lo reciba sepa de quién es y qué ofrece antes de abrirlo.

## Requirements

### Requirement: Título de la página
El título de la página SHALL ser "Edwin Adrada Ruiz | Ingeniero de Sistemas · Desarrollador Backend".

#### Scenario: Pestaña del navegador
- **WHEN** el visitante tiene el portafolio abierto en una pestaña
- **THEN** la pestaña y el historial muestran "Edwin Adrada Ruiz | Ingeniero de Sistemas · Desarrollador Backend"

### Requirement: Descripción para buscadores
La página SHALL declarar una descripción de entre 120 y 160 caracteres que diga quién es Edwin, su especialidad y que el sitio reúne su experiencia, proyectos y contacto.

#### Scenario: Resultado de búsqueda
- **WHEN** un buscador muestra el portafolio en sus resultados
- **THEN** puede usar esa descripción como texto bajo el título

### Requirement: Vista previa al compartir el enlace
La página SHALL declarar la información de vista previa (Open Graph) para las redes y aplicaciones de mensajería: título, descripción, la URL pública del sitio y una imagen con la foto de Edwin, servida desde el propio sitio con dirección absoluta.

#### Scenario: Compartir por LinkedIn o WhatsApp
- **WHEN** alguien pega el enlace del portafolio en LinkedIn o WhatsApp
- **THEN** aparece una tarjeta con la foto de Edwin, el título y la descripción
- **AND** al pulsarla se abre <https://edwinar99.github.io/Portafolio/>
