# Design

## Context

Hay dos bloques `.redes` por página: uno en `.header-extra` y otro en el pie. La regla `.redes { display: none }` del corte de 900 px oculta ambos. Los íconos son símbolos de Font Awesome Free 6.2.1 en un sprite dentro de cada página. El menú móvil es `#nav.responsive`, y su lista `#links` alimenta el resaltado de sección en `scripts.js`.

La motivación está en `proposal.md` y los requisitos en `specs/contacto-directo/spec.md`.

## Goals / Non-Goals

**Goals:**

- Que el contacto esté a un toque en cualquier dispositivo.
- No tocar `scripts.js`.

**Non-Goals:**

- Ocultar los datos a los robots de spam mediante JavaScript.

## Decisions

### Íconos

Se agregan al sprite `i-envelope` e `i-whatsapp`, de la misma versión de Font Awesome y con la atribución que ya existe.

### Móvil: bloque propio dentro del menú

En 360 px no caben el logo, el selector de idioma, el botón del menú y cuatro íconos en una línea. Se agrega dentro de `#nav`, después de `#links`, un bloque `.redes.redes-menu` que solo se muestra en 900 px o menos. La regla que oculta `.redes` pasa a afectar solo a `.header-extra .redes`, y así el pie queda visible.

- Queda fuera de `#links`, para que el script no lo trate como una sección.
- Alternativa descartada: mover el bloque del encabezado con JavaScript. Más código para evitar cuatro enlaces repetidos.

### Enlaces

- Correo: `mailto:edwinadradaruiz99@gmail.com`.
- WhatsApp: `https://wa.me/573229088679?text=<mensaje codificado>`, con `target="_blank" rel="noopener"`.

El mensaje cambia con el idioma, así que el `href` de WhatsApp difiere entre las dos páginas. Se agrega a las diferencias admitidas del README.

### Sección de contacto

Un bloque `.contacto-datos` entre el título y el formulario, con dos enlaces formados por ícono y texto. En escritorio van en una fila centrada; en móvil, uno debajo de otro. El correo puede partirse en pantallas muy angostas para no desbordar.

### Datos visibles en el HTML

El correo y el número van como texto normal. Ofuscarlos perjudica a los lectores de pantalla y a quien copia, y solo detiene a los robots más simples.

## Risks / Trade-offs

- [Spam por correo o WhatsApp] → Edwin lo aceptó al pedir publicarlos. Si crece, puede usar una dirección aparte.
- [Borrar los datos del sitio no los borra del historial de git] → Hay que tener certeza antes de publicar.
- [Cuatro íconos no caben en el encabezado entre 901 y unos 1050 px] → De 901 a 1100 px el menú y el selector de idioma usan letra de 14 px y menos separación.
