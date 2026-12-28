Edwin Adrada Ruiz - Portafolio

Codigo fuente de mi portafolio web.

## Idiomas

El sitio tiene dos páginas con la misma estructura:

- `index.html`: versión en español, en https://edwinar99.github.io/Portafolio/
- `en/index.html`: versión en inglés, en https://edwinar99.github.io/Portafolio/en/

Las dos comparten `assets/css/styles.css` y `assets/js/scripts.js`. Los textos que arma el script están en el objeto `TEXTOS` de `scripts.js`.

**Regla:** todo cambio de estructura o contenido en una página se aplica también a la otra. Después se ejecuta la comprobación de paridad desde la raíz del repositorio (en Git Bash):

```bash
paridad() { grep -oE '(id|class|src|href|data-src)="[^"]*"' "$1" | sed 's#\.\./assets/#./assets/#'; }
diff <(paridad index.html) <(paridad en/index.html)
```

Las únicas diferencias admitidas son el `canonical` del `<head>`, el enlace del selector de idioma (`./en/` frente a `../`) y los enlaces de WhatsApp, que llevan el mensaje inicial en el idioma de la página.

## Buscadores

`sitemap.xml` lista las direcciones canónicas de las dos páginas. Se actualiza solo al agregar o quitar una página, y se envía desde Google Search Console.

`google78193c54dd201eb7.html` demuestra a Google que el sitio es de Edwin. No se debe borrar ni renombrar.
