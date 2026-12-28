# Spec Delta

## MODIFIED Requirements

### Requirement: Proyectos mostrados
La sección de proyectos SHALL mostrar exactamente cinco tarjetas, en este orden: BeMyself, SAB, Sistema de Gestión Docente, Cuadre y Dúo Ride. La sección SHALL tener el título "Proyectos" y no SHALL mostrar el mensaje de error 404 anterior.

#### Scenario: Visitante abre la sección de proyectos
- **WHEN** el visitante navega a la sección de proyectos
- **THEN** ve el título "Proyectos" seguido de las tarjetas BeMyself, SAB, Sistema de Gestión Docente, Cuadre y Dúo Ride, en ese orden
- **AND** no ve el texto "AÚN NO HE SUBIDO PROYECTOS" ni la imagen 404

### Requirement: Estructura uniforme de tarjeta
Cada tarjeta SHALL tener la misma estructura, en este orden: bloque de vista previa, título del proyecto, línea de contexto, un solo párrafo de descripción y acciones. Ninguna tarjeta SHALL incluir tags, listas de viñetas ni bloques adicionales.

#### Scenario: Tarjetas comparables entre sí
- **WHEN** el visitante compara las cinco tarjetas
- **THEN** todas presentan los mismos elementos en el mismo orden
- **AND** solo difieren en el tipo de vista previa, en las acciones disponibles y en el ancho de la última tarjeta

### Requirement: Línea de contexto enlazada a la experiencia
La línea de contexto de un proyecto hecho en un empleo SHALL nombrar la empresa y enlazar a la entrada de experiencia correspondiente: BeMyself a Gestión de Seguridad Electrónica S.A. y SAB a Makrosoft S.A.S. La del Sistema de Gestión Docente SHALL indicar "Trabajo de grado · Universidad del Cauca · 2025". Las de Cuadre y Dúo Ride SHALL indicar "Proyecto personal · 2026".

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
- **WHEN** el visitante lee la tarjeta de Cuadre o la de Dúo Ride
- **THEN** ve "Proyecto personal · 2026" como texto, sin enlace
- **AND** la sección de experiencia no tiene ninguna entrada sobre Cuadre ni sobre Dúo Ride

### Requirement: Acciones por proyecto
Cada tarjeta SHALL mostrar solo las acciones que aplican: BeMyself, "Ver sitio" hacia <https://bemyself.com/>; SAB, "Ver galería" y un enlace secundario "Ir al sitio" hacia <https://sab-angular_app_4201.docxflow.com:8343/sab/login>; Sistema de Gestión Docente, solo "Ver galería"; Cuadre, "Ver galería" y "Ver código" hacia <https://github.com/EdwinAR99/cuadre>; Dúo Ride, "Ver galería" y "Ver código" hacia <https://github.com/EdwinAR99/duo-ride>. Solo Cuadre y Dúo Ride SHALL mostrar enlace a código, porque son los únicos repositorios públicos. Ninguna tarjeta SHALL ofrecer descargas.

#### Scenario: Enlace externo
- **WHEN** el visitante pulsa "Ver sitio" en BeMyself, "Ir al sitio" en SAB o "Ver código" en Cuadre o en Dúo Ride
- **THEN** el destino se abre en una pestaña nueva y el portafolio sigue abierto

#### Scenario: Sin enlaces a código
- **WHEN** el visitante ve las cinco tarjetas
- **THEN** BeMyself, SAB y Sistema de Gestión Docente no muestran una acción de código ni un aviso de repositorio privado
- **AND** solo las tarjetas de Cuadre y Dúo Ride muestran "Ver código"
- **AND** ninguna tarjeta muestra un enlace de descarga del APK

### Requirement: Distribución responsive
En pantallas anchas las tarjetas SHALL mostrarse en una cuadrícula de dos columnas, con las cuatro primeras tarjetas en dos filas de dos y Dúo Ride a todo el ancho en la tercera; en pantallas de 900 px o menos SHALL mostrarse en una sola columna, una debajo de otra.

#### Scenario: Vista en escritorio
- **WHEN** el visitante abre la sección en una pantalla de más de 900 px de ancho
- **THEN** ve BeMyself y SAB en la primera fila, y Sistema de Gestión Docente y Cuadre en la segunda
- **AND** Dúo Ride ocupa toda la tercera fila, con la vista previa a un lado y el texto al otro

#### Scenario: Vista en móvil
- **WHEN** el visitante abre la sección en una pantalla de 900 px de ancho o menos
- **THEN** ve las cinco tarjetas apiladas en una columna y cada vista previa ocupa el ancho de la tarjeta

### Requirement: Vista previa con capturas de teléfono
Las tarjetas de Cuadre y Dúo Ride SHALL mostrar como vista previa sus 4 capturas verticales de teléfono, una al lado de otra y completas, sin recortar la pantalla. Al pulsar una de ellas SHALL abrirse el visor ampliado en esa misma captura.

#### Scenario: Ver la app de un vistazo
- **WHEN** el visitante ve la tarjeta de Cuadre o la de Dúo Ride
- **THEN** ve las 4 pantallas de la app una al lado de otra, cada una completa de arriba abajo

#### Scenario: Abrir una pantalla concreta
- **WHEN** el visitante pulsa la tercera captura de Cuadre o de Dúo Ride
- **THEN** el visor ampliado se abre mostrando esa tercera captura
- **AND** puede pasar a la anterior o la siguiente como en las demás galerías

#### Scenario: Pantalla angosta
- **WHEN** el visitante ve la tarjeta de Cuadre o la de Dúo Ride en una pantalla de 900 px o menos
- **THEN** las 4 capturas siguen en una sola fila dentro del ancho de la tarjeta, sin desplazamiento horizontal de la página

#### Scenario: Pantallas de Dúo Ride
- **WHEN** el visitante recorre la galería de Dúo Ride
- **THEN** ve, en este orden, el inicio, una sesión conectada, la música compartida y el modo domicilios
