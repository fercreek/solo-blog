# blog.fercontreras.com en Astro — design (cómo se ve)

> **v2 · 10-nov-2026** · Fuente que gana: `solo-blog/DESIGN.md` + `solo-blog/src/styles/systemTokens.js` (el System de www).
> Boceto navegable: [`preview.html`](preview.html). Este archivo dice cómo ese lenguaje se adapta a **leer**. Al construir, se copia como `DESIGN.md` del repo nuevo.

## 1 · Concepto

El blog es **la misma marca que www, en modo lectura**. Se reconoce al instante (fondo void,
cian, bisel, etiquetas mono en mayúsculas), pero el cuerpo de un post es tranquilo: una columna,
letra grande, sin brillos encima del texto. El System enmarca; no compite con lo que se lee.

Regla de una línea: **los efectos (glow, bisel, riel) van en los bordes y las etiquetas; el texto del post va limpio.**

## 2 · Tokens — `src/styles/tokens.css`

Portados 1:1 de `systemTokens.js` a variables CSS. Ningún componente escribe un color a mano (RNF-05).

| Variable | Valor | Uso |
|---|---|---|
| `--sys-bg-deep` | `#05070D` | fondo de página |
| `--sys-panel` | `rgba(10,18,34,0.72)` | tarjetas de post |
| `--sys-panel-solid` | `#0A1222` | bloques de código |
| `--sys-cyan` | `#38BDF8` | bordes, ligas, acentos |
| `--sys-cyan-bright` | `#7DD3FC` | hover, títulos de tarjeta |
| `--sys-cyan-deep` | `#0EA5E9` | estado presionado |
| `--sys-shadow` | `#6D5DD3` | acento puntual (sólo etiquetas `shadow`) |
| `--sys-text` | `#E8F1FF` | texto (nunca blanco puro) |
| `--sys-muted` | `#94A8C4` | fechas, metadatos |
| `--sys-line` | `rgba(56,189,248,0.32)` | bordes y separadores |
| `--sys-bevel` / `--sys-bevel-sm` | `14px` / `6px` | corte de esquina |
| `--sys-glow-soft` / `-mid` | sombras de www | sólo hover de tarjetas y botones |
| `--font-mono` | JetBrains Mono | fechas, etiquetas, kicker |
| `--font-heading` | Poppins 600/700 | títulos |
| `--font-body` | Inter 400/500 | cuerpo |

Nuevos, sólo del blog (lectura):

| Variable | Valor | Por qué |
|---|---|---|
| `--read-measure` | `68ch` | ancho cómodo de línea |
| `--read-size` | `clamp(1.0625rem, 0.98rem + 0.4vw, 1.1875rem)` | 17 px en móvil → 19 px en escritorio |
| `--read-leading` | `1.7` | interlineado del cuerpo |
| `--space-1…6` | `4, 8, 16, 24, 40, 64 px` | escala única de espacios |

Sólo tema oscuro (www tampoco tiene claro). `color-scheme: dark` en `:root`.

## 3 · Tipografía

| Elemento | Fuente | Tamaño | Nota |
|---|---|---|---|
| Kicker (`▸ SYSTEM LOG`) | mono, mayúsculas, `letter-spacing: .12em` | 12–13 px | cian |
| H1 del post | Poppins 700 | `clamp(2rem, 1.4rem + 2.6vw, 3rem)` | `--sys-text` |
| H2/H3 del cuerpo | Poppins 600 | 1.5 / 1.25 rem | H2 con riel cian de 3 px a la izquierda |
| Cuerpo | Inter 400 | `--read-size` / `--read-leading` | |
| Metadatos (fecha · min · idioma) | mono | 13 px | `--sys-muted` |
| Código en línea | mono | .9em | fondo `--sys-panel-solid`, borde `--sys-line` |
| Bloque de código | mono | 14 px | tema Shiki `github-dark`, panel con bisel chico |
| Cita | Inter itálica | `--read-size` | borde izquierdo `--sys-shadow` |

## 4 · Componentes

| Componente | Qué es | Detalle |
|---|---|---|
| `SiteHeader` | barra superior | izquierda: `FER.CONTRERAS / BLOG` en mono (liga a `/`); derecha: `▸ fercontreras.com` (liga a www), `RSS`. Altura 56 px escritorio / 52 px móvil, fondo glass, riel cian inferior de 1 px |
| `SiteFooter` | pie | GitHub, LinkedIn, RSS, «© 2026 Fernando Contreras», liga a www. Mono 12 px |
| `SystemPanel` | marco biselado | `clip-path` del bisel de www, borde `--sys-line`, riel superior cian; sin animación si `prefers-reduced-motion` |
| `SystemBadge` | etiqueta | pill mono con punto: `cyan` (idioma, etiqueta) / `shadow` (borrador, sólo en dev) |
| `PostCard` | post en la lista | `SystemPanel` con: fecha mono · título Poppins · resumen 2 líneas · etiquetas. Toda la tarjeta es la liga (`<a>` envolvente); hover = glow suave |
| `Prose` | cuerpo del post | columna `--read-measure`, estilos de Markdown; imágenes al ancho de la columna con bisel chico |
| `PostMeta` | bajo el H1 | `10 NOV 2026 · 4 MIN · ES` + etiquetas |
| `PostNav` | al final del post | anterior / siguiente en dos `SystemPanel` chicos; en móvil apilados |
| `EmptyState` | inicio sin posts | panel con kicker `▸ SYSTEM LOG · 0 ENTRIES`, frase «El primer registro está en camino.», botón a www y botón RSS |

## 5 · Pantallas

### Inicio `/`

```
┌───────────────────────────────────────────────┐
│ FER.CONTRERAS / BLOG        ▸ fercontreras.com  RSS │
├───────────────────────────────────────────────┤
│ ▸ SYSTEM LOG                                   │
│ Fernando Contreras — notas de código, baile    │
│ y operación. (1 línea, liga a www para el perfil)│
│                                                │
│ ◢──────────────────────────────────◣            │
│  10 NOV 2026 · ES                               │
│  Título del post                                │
│  Resumen en dos líneas…                         │
│  [dance] [systems]                              │
│ ◥──────────────────────────────────◤            │
│ (más tarjetas, una columna, máx. 760 px)        │
├───────────────────────────────────────────────┤
│ GitHub · LinkedIn · RSS · © 2026 · fercontreras.com │
└───────────────────────────────────────────────┘
```

Una sola columna en todos los anchos (lista de lectura, no rejilla). Contenedor máx. 760 px centrado, gutter 16 px móvil / 24 px tablet.

### Post `/posts/<slug>/`

```
 ← Todos los posts                     (mono, liga)
 ▸ SYSTEM LOG · ENTRY
 Título grande del post
 10 NOV 2026 · 4 MIN · ES   [dance]
 ─────────────── riel cian ───────────────
 Cuerpo en columna de 68ch…
 ## Subtítulo con riel izquierdo
 …
 ◢ ← Anterior ◣   ◢ Siguiente → ◣
```

### Etiqueta `/tags/<tag>/`
Igual al inicio, con kicker `▸ TAG · DANCE` y contador `3 ENTRIES`.

### 404
`SystemPanel` centrado: kicker `▸ ERROR 404 · ROUTE NOT FOUND`, frase «Esta página no existe (o se mudó a fercontreras.com).», botones «Ir al blog» (primario) y «Ir a fercontreras.com» (secundario).

## 6 · Responsive

| Ancho | Cambios |
|---|---|
| 375 (móvil) | header 52 px, título del post 2 rem, tarjetas a ancho completo menos 16 px, `PostNav` apilado, áreas táctiles ≥ 44 px |
| 768 (tablet) | gutter 24 px, mismo flujo de una columna |
| 1280 (escritorio) | contenedor 760 px centrado; el cuerpo usa `--read-measure`; nada se estira a lo ancho |

Medición obligatoria (RNF-04, anchos de Calidad CC): `scrollWidth <= innerWidth` en los tres, en navegador real.

## 7 · Movimiento y accesibilidad

- Movimiento sólo en hover de tarjetas y botones (glow, 150 ms). Nada se anima al cargar.
- `@media (prefers-reduced-motion: reduce)` quita transiciones.
- Foco visible: contorno cian de 2 px con 2 px de separación en ligas y botones.
- Contraste: `--sys-text` y `--sys-muted` sobre `--sys-bg-deep` pasan 4.5:1; el cian sólo se usa en texto de 14 px o más.
- `<html lang>` según el post; estructura con `<header>`, `<main>`, `<article>`, `<footer>`; un solo `<h1>` por página.

## 8 · Estados de cada pantalla

La tabla de los seis estados vive en spec §6b. En diseño: «con datos», «vacío» y «404» tienen boceto en `preview.html`; los demás son N/A por ser sitio estático.

## 9 · Lo que NO lleva (y por qué)

- Animaciones de entrada, partículas o el «level-up» de www: distraen de leer y piden JavaScript (RNF-03).
- Foto/avatar: el perfil vive en www.
- Selector de idioma: spec D8.
- Tema claro: www no lo tiene; el blog sigue a la marca.
