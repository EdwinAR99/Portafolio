# formulario-contacto Specification

## Purpose
Permitir que un visitante escriba a Edwin desde el portafolio sin salir del sitio, con un formulario claro y accesible que filtre los envíos automáticos de spam.

## Requirements

### Requirement: Campos del formulario
El formulario de contacto SHALL pedir nombre completo, correo electrónico, asunto y mensaje. Los cuatro SHALL ser obligatorios, y el correo SHALL tener formato de dirección válida.

#### Scenario: Envío incompleto
- **WHEN** el visitante pulsa "Enviar mensaje" con algún campo vacío
- **THEN** el navegador no envía el formulario y señala el campo que falta

#### Scenario: Correo mal escrito
- **WHEN** el visitante escribe un correo sin "@" y pulsa "Enviar mensaje"
- **THEN** el navegador no envía el formulario y señala el campo de correo

### Requirement: Campos con etiqueta
Cada campo SHALL tener una etiqueta asociada que lo nombre, también cuando el diseño la oculte visualmente y muestre solo el texto de ejemplo.

#### Scenario: Lector de pantalla en el formulario
- **WHEN** un lector de pantalla entra en el campo de correo, incluso con el campo ya escrito
- **THEN** anuncia "Correo electrónico" como nombre del campo

### Requirement: Protección contra spam
El formulario SHALL incluir un campo trampa, invisible y fuera del recorrido con teclado, que una persona no llena. El servicio de envío SHALL descartar los envíos que lo traigan lleno. No SHALL pedirse un captcha al visitante.

#### Scenario: Visitante real
- **WHEN** una persona llena los cuatro campos visibles y envía
- **THEN** el mensaje llega a Edwin sin pasar por una pantalla de captcha

#### Scenario: Bot que llena todo
- **WHEN** un programa automático llena todos los campos, incluido el campo trampa, y envía
- **THEN** el mensaje no llega a Edwin

### Requirement: Regreso al portafolio
Tras un envío correcto, el visitante SHALL volver al portafolio.

#### Scenario: Envío correcto
- **WHEN** el servicio de envío acepta el mensaje
- **THEN** el visitante regresa a <https://edwinar99.github.io/Portafolio/>
