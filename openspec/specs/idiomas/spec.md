# idiomas Specification

## Purpose
Ofrecer el portafolio en español y en inglés, cada idioma en su propia dirección, para que Edwin pueda compartir directamente la versión que entiende quien la recibe y para que cada una se presente bien en buscadores y redes.

## Requirements

### Requirement: Dirección de cada idioma
El portafolio en español SHALL estar en <https://edwinar99.github.io/Portafolio/> y en inglés en <https://edwinar99.github.io/Portafolio/en/>. La dirección raíz SHALL mostrar siempre la versión en español, sin redirigir según el idioma del navegador.

#### Scenario: Navegador en inglés abre la raíz
- **WHEN** un visitante con el navegador configurado en inglés abre la dirección raíz
- **THEN** ve la versión en español, con el selector para cambiar a inglés

#### Scenario: Enlace directo en inglés
- **WHEN** un reclutador abre el enlace /en/ que le envió Edwin
- **THEN** ve todo el portafolio en inglés desde la primera carga

### Requirement: Paridad de contenido y estructura
La versión en inglés SHALL tener las mismas secciones, entradas, proyectos, imágenes, enlaces y comportamientos que la versión en español, en el mismo orden y con el texto traducido. Los requisitos de las demás capacidades SHALL cumplirse en ambas versiones, con sus textos traducidos.

#### Scenario: Comparar las dos versiones
- **WHEN** se recorren las dos páginas sección por sección
- **THEN** cada sección, entrada de experiencia, tarjeta de proyecto, imagen y enlace de una tiene su equivalente en la otra
- **AND** las galerías, el visor, el menú móvil y el formulario funcionan igual en ambas

#### Scenario: Texto que arma la página
- **WHEN** el visitante abre el visor en la versión en inglés
- **THEN** el contador muestra, por ejemplo, "2 of 4", y en la versión en español "2 de 4"

### Requirement: Elementos que no se traducen
Los nombres de personas, empresas, productos y proyectos, los nombres de tecnologías y las capturas de los proyectos SHALL ser los mismos en ambas versiones.

#### Scenario: Tarjeta de SAB en inglés
- **WHEN** el visitante lee la tarjeta de SAB en inglés
- **THEN** ve "SAB" y "Makrosoft S.A.S." sin traducir, y las mismas capturas que en español

### Requirement: Selector de idioma
Ambas versiones SHALL mostrar en el encabezado un selector "ES | EN" que indique el idioma actual y lleve a la otra versión, en la misma sección en la que está el visitante. El selector SHALL funcionar con teclado y anunciar a qué idioma lleva.

#### Scenario: Cambiar de idioma en una sección
- **WHEN** el visitante está leyendo la sección de proyectos en español y pulsa "EN"
- **THEN** se abre la versión en inglés en la sección de proyectos

#### Scenario: Idioma actual
- **WHEN** el visitante mira el selector en la versión en inglés
- **THEN** "EN" se ve como el idioma activo y no es un enlace

### Requirement: Metadatos por idioma
Cada versión SHALL declarar su idioma, su propia dirección canónica, la dirección de la otra versión como alternativa, la versión en español como opción por defecto, y su propio título, descripción y vista previa al compartir en su idioma.

#### Scenario: Compartir el enlace en inglés
- **WHEN** alguien pega el enlace /en/ en LinkedIn
- **THEN** la tarjeta muestra el título y la descripción en inglés, con la foto de Edwin

#### Scenario: Buscador
- **WHEN** un buscador indexa cualquiera de las dos páginas
- **THEN** encuentra declarada la otra versión como alternativa en su idioma

### Requirement: CV desde la versión en inglés
Mientras no exista un CV en inglés, la versión en inglés SHALL ofrecer el CV en español con la acción "Download CV (Spanish)", para que el visitante sepa de antemano en qué idioma lo recibe.

#### Scenario: Descargar CV en inglés
- **WHEN** el visitante de la versión en inglés pulsa "Download CV (Spanish)"
- **THEN** se abre el mismo CV de Google Drive que en la versión en español

### Requirement: Formulario por idioma
El formulario de contacto de cada versión SHALL tener sus etiquetas, textos de ejemplo y botón en el idioma de la página. Tras un envío correcto, SHALL devolver al visitante a la versión desde la que escribió.

#### Scenario: Envío desde la versión en inglés
- **WHEN** el visitante envía el formulario desde /en/
- **THEN** regresa a <https://edwinar99.github.io/Portafolio/en/>
