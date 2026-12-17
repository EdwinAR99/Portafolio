# Spec Delta

## MODIFIED Requirements

### Requirement: Proyectos mostrados
La sección de proyectos SHALL mostrar exactamente cuatro tarjetas, en este orden: BeMyself, SAB, Sistema de Gestión Docente y Cuadre. La sección SHALL tener el título "Proyectos" y no SHALL mostrar el mensaje de error 404 anterior.

#### Scenario: Visitante abre la sección de proyectos
- **WHEN** el visitante navega a la sección de proyectos
- **THEN** ve el título "Proyectos" seguido de las tarjetas BeMyself, SAB, Sistema de Gestión Docente y Cuadre, en ese orden
- **AND** no ve el texto "AÚN NO HE SUBIDO PROYECTOS" ni la imagen 404

### Requirement: Estructura uniforme de tarjeta
Cada tarjeta SHALL tener la misma estructura, en este orden: bloque de vista previa, título del proyecto, línea de contexto, un solo párrafo de descripción y acciones. Ninguna tarjeta SHALL incluir tags, listas de viñetas ni bloques adicionales.

#### Scenario: Tarjetas comparables entre sí
- **WHEN** el visitante compara las cuatro tarjetas
- **THEN** todas presentan los mismos elementos en el mismo orden
- **AND** solo difieren en el tipo de vista previa y en las acciones disponibles

### Requirement: Línea de contexto enlazada a la experiencia
La línea de contexto de un proyecto hecho en un empleo SHALL nombrar la empresa y enlazar a la entrada de experiencia correspondiente: BeMyself a Gestión de Seguridad Electrónica S.A. y SAB a Makrosoft S.A.S. La del Sistema de Gestión Docente SHALL indicar "Trabajo de grado · Universidad del Cauca · 2025". La de Cuadre SHALL indicar "Proyecto personal · 2026".

#### Scenario: Saltar a la experiencia desde SAB
- **WHEN** el visitante pulsa la línea de contexto de SAB
- **THEN** la página se desplaza a la entrada "Desarrollador Fullstack" de Makrosoft S.A.S. en la sección de experiencia

#### Scenario: Saltar a la experiencia desde BeMyself
- **WHEN** el visitante pulsa la línea de contexto de BeMyself
- **THEN** la página se desplaza a la entrada "Desarrollador Junior" de Gestión de Seguridad Electrónica S.A.

#### Scenario: Trabajo de grado
- **WHEN** el visitante lee la tarjeta de Sistema de Gestión Docente
- **THEN** ve "Trabajo de grado · Universidad del Cauca · 2025" como texto, sin enlace

#### Scenario: Proyecto personal
- **WHEN** el visitante lee la tarjeta de Cuadre
- **THEN** ve "Proyecto personal · 2026" como texto, sin enlace
- **AND** la sección de experiencia no tiene ninguna entrada sobre Cuadre

### Requirement: Acciones por proyecto
Cada tarjeta SHALL mostrar solo las acciones que aplican: BeMyself, "Ver sitio" hacia <https://bemyself.com/>; SAB, "Ver galería" y un enlace secundario "Ir al sitio" hacia <https://sab-angular_app_4201.docxflow.com:8343/sab/login>; Sistema de Gestión Docente, solo "Ver galería"; Cuadre, "Ver galería" y "Ver código" hacia <https://github.com/EdwinAR99/cuadre>. Solo Cuadre SHALL mostrar enlace a código, porque es el único repositorio público. Ninguna tarjeta SHALL ofrecer descargas.

#### Scenario: Enlace externo
- **WHEN** el visitante pulsa "Ver sitio" en BeMyself, "Ir al sitio" en SAB o "Ver código" en Cuadre
- **THEN** el destino se abre en una pestaña nueva y el portafolio sigue abierto

#### Scenario: Sin enlaces a código
- **WHEN** el visitante ve las cuatro tarjetas
- **THEN** BeMyself, SAB y Sistema de Gestión Docente no muestran una acción de código ni un aviso de repositorio privado
- **AND** solo la tarjeta de Cuadre muestra "Ver código"
- **AND** ninguna tarjeta muestra un enlace de descarga del APK

### Requirement: Capturas sin datos completos de terceros
En las capturas internas de los proyectos no SHALL aparecer nombres completos, correos completos ni documentos de identidad de terceros. Se permiten apellidos sueltos, usuarios ficticios, dominios de correo sin la parte local y los datos del propio Edwin. Las capturas de Cuadre SHALL usar datos financieros de ejemplo, no reales.

#### Scenario: Revisión de capturas de SAB
- **WHEN** el visitante amplía la captura de gestión de usuarios de SAB
- **THEN** puede ver apellidos sueltos, usuarios ficticios y dominios de correo
- **AND** no puede leer el nombre completo, el correo completo ni el documento de ningún tercero

#### Scenario: Revisión de capturas de Cuadre
- **WHEN** el visitante amplía cualquier captura de Cuadre
- **THEN** los saldos, cuentas y movimientos que ve son datos de ejemplo
- **AND** no corresponden a las finanzas reales de Edwin ni de terceros

### Requirement: Distribución responsive
En pantallas anchas las tarjetas SHALL mostrarse en una cuadrícula de dos columnas, con las cuatro tarjetas en dos filas de dos; en pantallas de 900 px o menos SHALL mostrarse en una sola columna, una debajo de otra.

#### Scenario: Vista en escritorio
- **WHEN** el visitante abre la sección en una pantalla de más de 900 px de ancho
- **THEN** ve BeMyself y SAB en la primera fila, y Sistema de Gestión Docente y Cuadre en la segunda

#### Scenario: Vista en móvil
- **WHEN** el visitante abre la sección en una pantalla de 900 px de ancho o menos
- **THEN** ve las cuatro tarjetas apiladas en una columna y cada vista previa ocupa el ancho de la tarjeta

## ADDED Requirements

### Requirement: Vista previa con capturas de teléfono
La tarjeta de Cuadre SHALL mostrar como vista previa sus 4 capturas verticales de teléfono, una al lado de otra y completas, sin recortar la pantalla. Al pulsar una de ellas SHALL abrirse el visor ampliado en esa misma captura.

#### Scenario: Ver la app de un vistazo
- **WHEN** el visitante ve la tarjeta de Cuadre
- **THEN** ve las 4 pantallas de la app una al lado de otra, cada una completa de arriba abajo

#### Scenario: Abrir una pantalla concreta
- **WHEN** el visitante pulsa la tercera captura de Cuadre
- **THEN** el visor ampliado se abre mostrando esa tercera captura
- **AND** puede pasar a la anterior o la siguiente como en las demás galerías

#### Scenario: Pantalla angosta
- **WHEN** el visitante ve la tarjeta de Cuadre en una pantalla de 900 px o menos
- **THEN** las 4 capturas siguen en una sola fila dentro del ancho de la tarjeta, sin desplazamiento horizontal de la página

### Requirement: Visor con capturas verticales
El visor ampliado SHALL mostrar las capturas verticales completas, ajustadas a la altura disponible de la pantalla y sin recortes.

#### Scenario: Ampliar una captura de Cuadre
- **WHEN** el visitante pulsa "Ver galería" en la tarjeta de Cuadre
- **THEN** ve la primera captura completa, de la barra superior a la inferior de la app, sin necesidad de desplazar la página
