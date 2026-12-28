# Tasks

## 1. Páginas

- [x] 1.1 Cambiar `<title>` y `og:title` en las dos páginas por los de la spec. Verificar que coinciden entre sí en cada idioma y que no queda el título anterior.
- [x] 1.2 Cambiar el texto de `.bienvenida` a "Bienvenidos a mi portafolio" y "Welcome to my portfolio". Verificar en escritorio y a 360 px que la portada se sigue viendo bien.
- [x] 1.3 Agregar el bloque JSON-LD de `design.md` en las dos páginas. Verificar que es JSON válido, que no incluye correo ni teléfono y que <https://validator.schema.org/> no muestra errores.

## 2. Mapa del sitio

- [x] 2.1 Crear `sitemap.xml` en la raíz con las dos direcciones canónicas. Verificar que es XML válido y que cada dirección coincide con el `canonical` de su página.
- [x] 2.2 Agregar al README una línea sobre `sitemap.xml` y cuándo actualizarlo (al agregar o quitar una página). Verificar que ejecutar la comprobación de paridad sigue mostrando solo las diferencias admitidas.

## 3. Search Console y enlaces

- [ ] 3.1 Edwin crea en Search Console la propiedad de prefijo `https://edwinar99.github.io/Portafolio/` y entrega el archivo de verificación. Publicarlo en la raíz del repositorio y verificar que Search Console confirma la propiedad después de publicar.
- [ ] 3.2 Enviar `sitemap.xml` y pedir la indexación de las dos direcciones en Search Console. Verificar que el mapa figura como leído, con 2 páginas.
- [x] 3.3 Con la autorización de Edwin, poner la dirección del portafolio y una descripción en el repositorio de GitHub. Verificar con `gh repo view --json homepageUrl,description`.
- [x] 3.4 Edwin agrega la dirección en el campo de sitio web de su perfil de GitHub y en LinkedIn. Verificar que ambos enlaces abren el portafolio.

## 4. Revisión final

- [ ] 4.1 Recorrer cada escenario de la spec en el sitio publicado. Verificar que las dos páginas y `sitemap.xml` responden 200 y que ninguna página declara `noindex`.

## Workflow follow-up

- Una o dos semanas después, revisar en Search Console si las dos páginas están indexadas y buscar "Edwin Adrada Ruiz Portafolio".
- Archivar el cambio cuando esté publicado y revisado.
