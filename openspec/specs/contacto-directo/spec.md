# contacto-directo Specification

## Purpose
Permitir que un reclutador contacte a Edwin por correo, WhatsApp, GitHub o LinkedIn desde cualquier parte del portafolio y en cualquier dispositivo, sin pasar por el formulario.

## Requirements

### Requirement: Íconos de contacto en encabezado y pie
El encabezado y el pie SHALL mostrar cuatro enlaces con ícono, en este orden: GitHub, LinkedIn, correo y WhatsApp. En el encabezado y el pie no SHALL aparecer escritos el correo ni el número.

#### Scenario: Encabezado en escritorio
- **WHEN** el visitante abre el portafolio en una pantalla de más de 900 px de ancho
- **THEN** ve los cuatro íconos en el encabezado, en una sola línea con el menú y el selector de idioma

#### Scenario: Lector de pantalla
- **WHEN** un lector de pantalla llega al ícono de correo o al de WhatsApp
- **THEN** anuncia a qué medio de contacto lleva

### Requirement: Contacto disponible en móvil
En pantallas de 900 px o menos, los cuatro íconos SHALL estar en el pie y dentro del menú desplegable.

#### Scenario: Menú desplegable
- **WHEN** el visitante abre el menú en una pantalla de 360 px de ancho
- **THEN** ve los cuatro íconos debajo de las secciones, sin desplazamiento horizontal

#### Scenario: Pie en móvil
- **WHEN** el visitante llega al final de la página en un teléfono
- **THEN** ve los cuatro íconos en el pie

### Requirement: Datos escritos en la sección de contacto
La sección de contacto SHALL mostrar, junto al formulario, el correo edwinadradaruiz99@gmail.com y el número +57 322 908 8679 como texto que se puede copiar y como enlaces.

#### Scenario: Copiar los datos
- **WHEN** el visitante llega a la sección de contacto
- **THEN** lee el correo y el número completos y puede seleccionarlos
- **AND** el formulario sigue disponible

### Requirement: Abrir el correo
Los enlaces de correo SHALL abrir un mensaje nuevo dirigido a edwinadradaruiz99@gmail.com en la aplicación de correo del visitante.

#### Scenario: Pulsar el correo
- **WHEN** el visitante pulsa el correo en el encabezado, el pie o la sección de contacto
- **THEN** su aplicación de correo abre un mensaje con esa dirección como destinatario

### Requirement: Abrir WhatsApp
Los enlaces de WhatsApp SHALL abrir en una pestaña nueva un chat con el número +57 322 908 8679 y un mensaje inicial en el idioma de la página, que el visitante puede editar antes de enviar.

#### Scenario: Desde la versión en español
- **WHEN** el visitante pulsa WhatsApp en la versión en español
- **THEN** se abre el chat con "Hola, Edwin. Vi tu portafolio y me gustaría hablar contigo."

#### Scenario: Desde la versión en inglés
- **WHEN** el visitante pulsa WhatsApp en /en/
- **THEN** se abre el chat con "Hi Edwin, I saw your portfolio and would like to talk with you."
