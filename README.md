# PAPIROMESA · Opening Credits

Dos pantallas de apertura, un solo diseño. Papel, origami y tipografía editorial.

> **Esto es un splash screen / opening credits**, la pantalla que muestra la
> marca al inicio de un juego o una web —como los logos de SEGA, EA o
> PlayStation antes del menú—. **No es una lista de créditos de equipo.**

- **`web/`** → PAPIROMESA-UX (desarrollo web) · acento verde tinta
- **`games/`** → PAPIROMESA GAMES (videojuegos) · acento terracota

Cada panel es una página independiente que se incrusta por URL con un
`<iframe>`. No hay frameworks, ni build, ni dependencias externas: HTML, CSS y
JS a mano.

---

## Estructura

```
papiromesa-credits/
├── index.html          Vista previa + botones para copiar el código
├── embed.js            Altura automática de los iframes
├── serve.js            Servidor local para previsualizar (opcional)
├── assets/
│   ├── credits.css     Diseño compartido (tokens + panel)
│   └── panel.js        Año dinámico + aviso de altura
├── web/index.html      Opening credits de PAPIROMESA-UX
├── games/index.html    Opening credits de PAPIROMESA GAMES
└── .nojekyll           Necesario para GitHub Pages
```

El CSS es **uno solo** para los dos paneles: así el diseño nunca se
desincroniza entre divisiones.

---

## Publicar en GitHub Pages

1. Sube la carpeta a un repositorio (por ejemplo `papiromesa-credits`).
2. En GitHub: **Settings → Pages**.
3. *Source*: **Deploy from a branch** → rama `main` → carpeta `/ (root)`.
4. Espera un minuto. Las URLs quedan así:

```
https://USUARIO.github.io/papiromesa-credits/web/
https://USUARIO.github.io/papiromesa-credits/games/
https://USUARIO.github.io/papiromesa-credits/          ← vista previa
```

También funciona en Netlify, Vercel, Cloudflare Pages o cualquier hosting
estático.

### Ver en local

```bash
cd papiromesa-credits
node serve.js
```

Abre `http://localhost:8080/` en el navegador. `serve.js` solo es para
previsualizar; en producción no se usa.

---

## Incrustar un panel

```html
<iframe data-pm-credits
        src="https://USUARIO.github.io/papiromesa-credits/games/"
        title="Opening Credits — PAPIROMESA GAMES"
        height="760" loading="lazy"></iframe>

<script src="https://USUARIO.github.io/papiromesa-credits/embed.js" defer></script>
```

- `data-pm-credits` activa la altura automática.
- **El script se incluye una sola vez por página**, aunque pongas varios paneles.
- `height="760"` es solo el respaldo si JavaScript está desactivado.
- `embed.js` pone el ancho al 100 %, quita el borde y ajusta la altura real.
- Funciona en cualquier sitio que admita HTML. En un juego (Unity, Godot, etc.)
  puedes abrir la URL en un navegador integrado o en el navegador del sistema.

### Solo URL

Si no quieres JavaScript, el iframe también funciona con una altura fija:

```html
<iframe src="https://USUARIO.github.io/papiromesa-credits/web/"
        title="Opening Credits — PAPIROMESA-UX"
        style="width:100%;height:600px;border:0"
        loading="lazy"></iframe>
```

---

## Editar la pantalla

En `web/index.html` o `games/index.html`:

- `<h1 class="opening__wordmark">` → nombre grande (PAPIROMESA).
- `<p class="opening__division">` → división (UX / GAMES).
- `<p class="opening__tagline">` → frase corta bajo la división.
- `<p class="opening__legal">` → copyright y aviso legal.
- `<span class="stamp">` → sello de versión.

### Créditos de motor / middleware (opcional)

Si quieres acreditar herramientas en la misma pantalla, añade una línea al pie
o cambia la tagline:

```html
<p class="opening__tagline">Hecho con Three.js · Audio con Wwise</p>
```

### Año

Es automático (`panel.js`). Si quieres fijarlo, cambia el `2026` del `<span
data-year>` y borra el bloque del año en `assets/panel.js`.

### Enlace al estudio

El pie no incluye enlace a propósito, para que el panel sea portable. Si
quieres añadirlo, edita `<p class="opening__legal">`:

```html
<p class="opening__legal">
  © <span data-year>2026</span>
  <a href="https://tudominio.com">PAPIROMESA-UX</a>
  <span class="opening__legal-sub">Todos los derechos reservados</span>
</p>
```

---

## Cambiar el color de acento

En `assets/credits.css`:

```css
[data-accent="web"]   { --accent:#2f636a; --accent-ink:#24515a; }
[data-accent="games"] { --accent:#a4442a; --accent-ink:#8c3820; }
```

El atributo está en el `<body>` de cada panel: `data-accent="web"` o
`data-accent="games"`.

---

## Añadir otra división

1. Copia `games/` a `nueva-division/`.
2. En el `<body>`, cambia `data-accent="games"` por el nombre nuevo.
3. Añade su acento en `credits.css`.
4. Ajusta el `<title>`, el wordmark, la división y la tagline.
5. En `index.html`, duplica un bloque `.pv-block` y actualiza los botones.

---

## Notas técnicas

- **Sin dependencias**: no hay fuentes externas ni CDN. Usa las fuentes del
  sistema (serif editorial + sans + mono).
- **Modo claro forzado**: `color-scheme: light` para que el papel se vea igual
  aunque la web que lo incrusta esté en modo oscuro.
- **Fondo transparente**: el iframe deja ver la página anfitriona; la tarjeta
  de papel flota con su propia sombra.
- **Altura de apertura**: el panel mide entre 430 y 540 px según el ancho, para
  sentirse como una pantalla de inicio sin ocupar toda la página.
- **Accesibilidad**: HTML semántico, contraste alto, `focus-visible`, texto
  escalable. No hay animaciones ni movimiento.
- **Impresión**: los créditos se pueden imprimir sin sombras ni sello.
- **Parámetro interno** `?pm=…`: lo añade `embed.js` para identificar cada
  iframe. No lo necesitas al usar el panel.

---

PAPIROMESA · v1.0
