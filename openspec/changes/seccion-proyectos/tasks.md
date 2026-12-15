# Tasks

## 1. Contenido e imágenes

- [x] 1.1 Recibir las capturas originales en `assets/img/proyectos/` (BeMyself, SAB 1-4, Trabajo de grado 1-3) y confirmar que los tres repositorios son privados
- [x] 1.2 Ocultar en `SAB 2.png` los nombres de pila y la parte local de los correos de terceros; verificar que no se lee ningún nombre completo ni correo completo de terceros
- [x] 1.3 Convertir `BeMyself.png` a WebP de ~1200 px de ancho en `assets/img/proyectos/bemyself/pagina.webp`; verificar que pesa menos de ~500 KB y que el texto sigue legible
- [x] 1.4 Convertir las capturas de SAB (perfil, gestión de usuarios, roles, login) y del trabajo de grado (login, inicio, plan de estudio) a WebP de ~1200 px, con nombres sin espacios en `assets/img/proyectos/sab/` y `assets/img/proyectos/gestion-docente/`; verificar que existen todas y que ninguna supera ~200 KB
- [x] 1.5 Retirar los PNG originales del sitio publicado (moverlos fuera del repositorio o borrarlos tras la conversión); verificar con `git status` que no se suben
- [x] 1.6 Redactar los tres párrafos sobre el producto (qué es BeMyself; qué hace SAB y que el trabajo abarcó dos etapas; qué hace el Sistema de Gestión Docente y sus tecnologías principales); verificar que ninguno repite frases, logros ni tags de la sección de experiencia

## 2. Estructura HTML de la sección

- [x] 2.1 Reemplazar en `index.html` el placeholder 404 y el bloque comentado antiguo de `#proyectos` por el título "Proyectos" y una rejilla con las tres tarjetas en orden BeMyself, SAB, Sistema de Gestión Docente; verificar en el navegador que ya no aparece el texto 404
- [x] 2.2 Agregar `id` a las entradas de experiencia de GSE ("Desarrollador Junior") y Makrosoft ("Desarrollador Fullstack" y "Desarrollador Back / Tester") sin cambiar su contenido; verificar que navegar a cada ancla lleva a la entrada correcta
- [x] 2.3 Maquetar cada tarjeta con vista previa, título, línea de contexto (enlace a la entrada de experiencia en BeMyself y SAB; "Trabajo de grado · Universidad del Cauca · 2025" en Gestión Docente), un párrafo y acciones, sin tags, con `alt` descriptivo en cada imagen y `loading="lazy"`; verificar que las tres tarjetas tienen los mismos elementos en el mismo orden
- [x] 2.4 Agregar las acciones: "Ver sitio" → `https://bemyself.com/` en BeMyself; "Ver galería" e "Ir al sitio" → `https://sab-angular_app_4201.docxflow.com:8343/sab/login` en SAB; solo "Ver galería" en Gestión Docente; enlaces externos con `target="_blank" rel="noopener"`; verificar que abren en pestaña nueva y que ninguna tarjeta tiene "Código"

## 3. Estilos

- [x] 3.1 Estilar las tarjetas en `styles.css` alineadas con `.timeline-content` (colores, radios, tipografía) y la rejilla de 3 columnas que pasa a 1 columna en el `@media (max-width: 900px)`; verificar en escritorio y con el ancho reducido a 900 px
- [x] 3.2 Implementar la captura desplazable con `object-fit: cover` y transición de `object-position` de arriba a abajo en `:hover`, sin animación en `@media (hover: none)`; verificar que recorre la página al pasar el puntero y vuelve al soltar
- [x] 3.3 Eliminar las reglas `#proyectos .conten*` del placeholder y borrar `assets/img/404.png` si ya nada lo referencia; verificar con una búsqueda que no quedan referencias a `conten` ni a `404.png`

## 4. Galería y visor

- [x] 4.1 Agregar en `scripts.js`, dentro del `DOMContentLoaded` existente, la lógica de galería: las miniaturas cambian `src` y `alt` de la imagen principal y marcan la activa; verificar en SAB y Gestión Docente que cada miniatura cambia la imagen principal
- [x] 4.2 Agregar un único `<dialog>` de visor y su lógica: "Ver galería" lo abre con las capturas de esa tarjeta, permite anterior y siguiente, y se cierra con botón, Escape o clic fuera; verificar los tres cierres y que la página no se desplaza al cerrar
- [x] 4.3 Estilar el visor y los controles de la galería (incluido el foco visible de las miniaturas y botones); verificar que todo se puede usar solo con teclado

## 5. Verificación integral

- [x] 5.1 Recorrer la sección contra cada escenario de `specs/proyectos/spec.md` en escritorio y en un móvil real o emulado, y verificar que todos se cumplen
- [x] 5.2 Revisar en las herramientas de desarrollo que las imágenes de proyectos se cargan en diferido y que no hay errores en la consola

## Workflow follow-up

- Archivar el cambio cuando la sección esté publicada y revisada.
