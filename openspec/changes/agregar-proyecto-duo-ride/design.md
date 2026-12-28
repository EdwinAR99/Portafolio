# Design

## Context

`.proyectos-grid` tiene dos columnas y cuatro `.proyecto-card`; una quinta dejaría un hueco. La variante `.proyecto-preview--movil[data-galeria]`, creada para Cuadre, ya muestra 4 capturas verticales en 256 px de alto y abre el visor en la captura pulsada. `iniciarGalerias()` la reconoce porque no tiene `.galeria-principal`.

La motivación está en `proposal.md` y los requisitos en `specs/proyectos/spec.md`.

## Goals / Non-Goals

**Goals:**

- Cerrar la cuadrícula sin huecos y sin quitar protagonismo a los proyectos laborales.
- Reutilizar la galería de Cuadre sin tocar el script.

**Non-Goals:**

- Un sistema general de tarjetas destacadas.

## Decisions

### Tarjeta a todo el ancho, al final

La tarjeta lleva además la clase `proyecto-card--ancha`: `grid-column: 1 / -1` y `flex-direction: row`, con la vista previa a su ancho natural (unos 500 px) y el cuerpo en el resto. El orden del HTML es el de todas las tarjetas. En 900 px o menos vuelve a `flex-direction: column`.

- Las capturas miden 110×232 px. A 901 px de ancho, dos mitades iguales las recortarían; con el ancho natural se ven completas y el párrafo ocupa más líneas.
- El diseño de Cuadre descartó una tarjeta a todo el ancho porque sugería que era el proyecto principal. Con cinco tarjetas la alternativa es un hueco. Ponerla en la última fila, con la misma altura de vista previa que las demás, reduce ese efecto.
- Alternativa descartada: tres columnas (3 + 2). Deja un hueco igual y hace ilegibles las capturas horizontales.
- Alternativa descartada: ponerla primera. El perfil es backend y los proyectos laborales pesan más para ese puesto.

### Contenido

| Elemento | Español | Inglés |
| --- | --- | --- |
| Título | Dúo Ride | Dúo Ride |
| Contexto | Proyecto personal · 2026 | el mismo texto que usa Cuadre en `/en/` |
| Párrafo | App Android que convierte dos teléfonos en un intercomunicador para moto: conductor y pasajero hablan por Wi-Fi Direct, sin necesidad de internet, y comparten música. También tiene un modo para domiciliarios, que pasa la dirección de un pedido a Waze o Google Maps en el teléfono de la moto. La desarrollé con Kotlin y WebRTC. | Traducción del mismo párrafo |
| Acciones | Ver galería · Ver código | las mismas etiquetas que usa Cuadre en `/en/` |

"Sin necesidad de internet" se aplica solo a la conversación: transmitir música de una app en línea y navegar con Waze o Maps sí lo requieren.

### Capturas

Se toman de `docs/capturas/` del repositorio público de Dúo Ride. Son PNG de 540×1136, en español y en tema oscuro. Se revisaron al preparar este cambio y no muestran nombres, correos, teléfonos ni direcciones. Se convierten a WebP sin cambiar el tamaño: 1136 px de alto alcanzan para el visor, que usa hasta 82 vh.

| Original | Destino | `alt` |
| --- | --- | --- |
| `inicio.png` | `01-inicio.webp` | Dúo Ride: inicio con los botones para crear un intercomunicador o unirse, y el acceso al modo domicilios |
| `sesion.png` | `02-sesion.webp` | Dúo Ride: sesión conectada, con el micrófono, los audífonos y la batería de cada persona, y el botón para silenciar |
| `musica.png` | `03-musica.webp` | Dúo Ride: música compartida, con los controles para pausar y cambiar de canción |
| `modo-domicilios.png` | `04-domicilios.webp` | Dúo Ride: modo domicilios, para elegir entre el teléfono de pedidos y el de la moto |

En `/en/` se usan las mismas imágenes, como pide la spec `idiomas`, con el `alt` traducido.

## Risks / Trade-offs

- [Las capturas de sesión y de música se parecen en miniatura] → Se acepta: el visor muestra la diferencia. Si estorba, `qr.png` puede reemplazar la de sesión después de revisarla.
- [Las capturas en español aparecen en la página en inglés] → Es la regla vigente de `idiomas`, y Cuadre ya funciona así.
- [La app sigue en desarrollo y sus pantallas pueden cambiar] → El párrafo no menciona versión, y "Ver código" lleva siempre a lo más reciente.
