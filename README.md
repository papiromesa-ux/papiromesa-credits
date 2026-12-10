# PAPIROMESA · Créditos

Dos paneles de créditos, un solo diseño. Papel, origami y tipografía editorial.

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
├── web/index.html      Panel PAPIROMESA-UX
├── games/index.html    Panel PAPIROMESA GAMES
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
        title="Créditos — PAPIROMESA GAMES"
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
        title="Créditos — PAPIROMESA-UX"
        style="width:100%;height:760px;border:0"
        loading="lazy"></iframe>
```

---

## Editar los créditos

### Roles y textos

En `web/index.html` o `games/index.html`:

- `<h1 class="wordmark">` → nombre grande.
- `<p class="division">` → división y descripción.
- `<p class="lede">` → frase de presentación.
- `<dl class="meta">` → ficha (división, especialidad, alcance, panel).
- `<ul class="roles">` → lista de créditos. Cada línea:

```html
<li class="role">
  <span class="role__n" aria-hidden="true">01</span>
  <span class="role__name">Dirección creativa</span>
</li>
```

Para poner **nombre y rol** en la misma línea, cambia el contenido:

```html
<li class="role">
  <span class="role__n" aria-hidden="true">01</span>
  <span class="role__name">Dirección creativa — Tu Nombre</span>
</li>
```

### Año

Es automático (`panel.js`). Si quieres fijarlo, cambia el `2026` del `<span
data-year>` y borra el bloque del año en `assets/panel.js`.

### Enlace al estudio

El pie no incluye enlace a propósito, para que el panel sea portable. Si
quieres añadirlo, edita `<p class="foot__meta">`:

```html
<p class="foot__meta">
  © <span data-year>2026</span>
  <a href="https://tudominio.com">PAPIROMESA-UX</a>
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
4. Ajusta el `<title>`, el wordmark y los créditos.
5. En `index.html`, duplica un bloque `.pv-block` y actualiza los botones.

---

## Notas técnicas

- **Sin dependencias**: no hay fuentes externas ni CDN. Usa las fuentes del
  sistema (serif editorial + sans + mono).
- **Modo claro forzado**: `color-scheme: light` para que el papel se vea igual
  aunque la web que lo incrusta esté en modo oscuro.
- **Fondo transparente**: el iframe deja ver la página anfitriona; la tarjeta
  de papel flota con su propia sombra.
- **Accesibilidad**: HTML semántico, contraste alto, `focus-visible`, texto
  escalable. No hay animaciones ni movimiento.
- **Impresión**: los créditos se pueden imprimir sin sombras ni sello.
- **Parámetro interno** `?pm=…`: lo añade `embed.js` para identificar cada
  iframe. No lo necesitas al usar el panel.

---

PAPIROMESA · v1.0
