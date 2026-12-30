# Fernando Contreras · Portafolio verde

14 de diciembre de 2026. Esta edición comparte los planos del Cerro de la Silla y las fuentes Archivo, Instrument Serif, Inter y JetBrains Mono con el blog. Los datos siguen en el perfil de React. Los artículos y el currículum de baile se enlazan en blog.fercontreras.com.

- La portada distingue productos, proyectos para clientes, servicios y Agencia Cero. El enlace de trayectoria sigue en /projects. El bloque del sistema conserva sus reglas de vigencia.
- La paleta está en src/styles/profileTokens.css. El mapa de compatibilidad para las páginas interiores sigue en systemTokens.js y soloLevelingTheme.js. Los nombres de las propiedades históricas siguen siendo compatibles con sus componentes.
- Los movimientos de src/styles/monterrey.css dependen del soporte de animaciones al desplazar la página y respetan la preferencia de movimiento reducido.
- El idioma inicial es español. La elección de ES o EN persiste entre las siete rutas. Los textos de navegación y el acceso al blog respetan ese idioma.

## Referencia histórica del sistema anterior

# DESIGN.md — Solo Leveling "System" design language

> Fuente única de verdad del rediseño de fercontreras.com.
> Todo componente nuevo importa de aquí. NO hardcodear hex/bevel/glow.
> Update: 2026-05-30

## 1. Concepto

El sitio se siente como una **"System window"** de Solo Leveling: paneles de
cristal azul-cian translúcido, esquinas biseladas (cortadas), bordes con glow
eléctrico, tipografía mono uppercase para datos/labels, badges tipo `LV.XX`.
No es decorativo random: refuerza la narrativa de **operador que sube de nivel
con disciplina sistémica**.

## 2. Tokens — `src/styles/systemTokens.js` (`sys`)

| Token | Valor | Uso |
|-------|-------|-----|
| `sys.color.bgDeep` | `#05070D` | fondo void de página |
| `sys.color.panel` | `rgba(10,18,34,0.72)` | relleno glass de panel |
| `sys.color.cyan` | `#38BDF8` | System core (bordes, acentos) |
| `sys.color.cyanBright` | `#7DD3FC` | highlight / texto sobre oscuro |
| `sys.color.cyanDeep` | `#0EA5E9` | profundidad / pressed |
| `sys.color.shadow` | `#6D5DD3` | acento "monarca de sombras" |
| `sys.color.amber` | `#FBBF24` | level-up / MVP / warning |
| `sys.color.text` | `#E8F1FF` | texto primario (NUNCA blanco puro) |
| `sys.color.muted` | `#94A8C4` | texto secundario |
| `sys.bevel` / `sys.bevelSm` | `14px` / `6px` | corte de esquina System |
| `sys.font.mono/heading/body` | JetBrains Mono / Poppins / Inter | — |
| `sys.glow.soft/mid/strong/amber` | box-shadows | glows estándar |
| `sys.windowClip(b)` | fn → clip-path | corte bisel reutilizable |

**Reglas de color:** cian = el lenguaje. Ámbar = solo para "level-up"/MVP/alerta.
Morado-sombra = acento puntual, no protagonista. Blanco puro prohibido (usar `text`).

## 3. Primitivos — `src/components/system/`

| Componente | Import | Props | Qué es |
|-----------|--------|-------|--------|
| `SystemPanel` | `from '../components/system'` | `$compact`, `$reduced`, `$interactive`, + motion | Panel glass biselado canónico (cualquier card). Riel superior animado + hover glow + light sweep. |
| `SystemBadge` | idem | `$variant: cyan\|amber\|shadow` | Pill de status mono con dot. |
| `SystemButton` | idem (o `../components/SystemButton`) | `variant: primary\|secondary`, `to\|href` | CTA System (bisel + sweep + glow). |
| `sys` | idem | — | tokens. |

Barrel: `import { SystemPanel, SystemBadge, SystemButton, sys } from '../components/system'`

**Accesibilidad:** todo primitivo respeta `prefers-reduced-motion` (pasar
`$reduced={useReducedMotion()}` y omitir animaciones de entrada).

## 4. Estado de rollout por vista

Aplicar **en orden**, vista por vista. Cada vista importa los primitivos — no
reinventa estilos.

| Orden | Vista | Estado | Notas |
|-------|-------|--------|-------|
| 1 | **Projects** | ✅ hecho | ProjectCard + hackathon cards = SystemPanel. LV badges, mono, cian. |
| 2 | **About** | ✅ v2 | Bio + hobbies + Systems-in-Production = SystemPanel. Accordion dance/exhibitions migrado a System (bevel, mono triggers, cyan stats). |
| 3 | **Contact** | ✅ | CTA System + cards de canal migradas (cian, bevel, mono labels, glow hover). |
| 4 | **Home** | ✅ | Hero = System window (kicker mono, name cian, rail). Copy reframed a PRESENTACIÓN (no venta / no job-seeking). CTAs → /projects + /about. Featured = 3 productos (Studio Link, Vayla, Litebox) en PostCard System. |
| 5 | **Now** | ✅ | Activity cards + focus = SystemPanel, SystemBadge (DEV/ACTIVE/TRADING/DANCE), mono meta, location badge mono cian. |
| 6 | **Impossible List** | ✅ | Stats = mini System windows, items con accent stripe + SystemBadge (done cyan / in-progress shadow), search/filtros System. |

**Paleta unificada (2026-05-30):** todo el sitio = AZUL/cian. Tokens del theme (`soloLevelingTheme.js`) y ~500 hardcodes morado+warm → cian. Cero morado/dorado/naranja/ámbar en `src/`. MVP badge = cian outline (vs producción cian sólido).

Globales migrados: **Navbar** ✅ (mono + `▸` + glass), **Footer** ✅ (riel cian + mono).
Deuda técnica menor: `ProjectCard.jsx` tiene chrome propio (ya System) — podría basarse en `SystemPanel`. Accordion dance de About = About v2 pendiente.

## 4b. Inner pages: one full-width layout (30 Dec 2026)

Every inner page (about, projects, system, now, contact, impossible list, 404) is built with `src/components/Page.jsx` and
`src/styles/pages.css`. No page brings its own styles.

- **Page**: full-width green hero with the Monterrey landscape, a large title (last word in the script face), the lead, dated facts and links to the sections.
- **Section**: a band that reaches both edges. Bands alternate by themselves; `dark` marks the green ones, `split` keeps the title still while the text scrolls.
- **Rows** for lists of names (products, projects, channels), **Cards** for 2 to 4 columns, **CountUp** for figures, `pg-acc` for disclosures.
- Side margin is `--gutter` on the whole site, header, home and footer included. There is no centered box with empty sides.
- Colors are the tokens in `profileTokens.css`; light and dark follow the system. The old bevels, blue glow and panels are gone from these pages.
- Motion: title rises on load, lines and text appear with scroll (`animation-timeline`), rows fill on hover, figures count once. Without support or with reduced motion everything is visible from the start.

## 5. Snippets canónicos

```js
// Panel System interactivo con reveal on-scroll
import { useReducedMotion } from 'framer-motion';
import { SystemPanel, SystemBadge, sys } from '../components/system';

const r = useReducedMotion();
<SystemPanel $reduced={r}
  initial={r ? false : { opacity: 0, y: 24 }}
  whileInView={r ? undefined : { opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}>
  <SystemBadge $variant="cyan">In Production</SystemBadge>
  ...
</SystemPanel>
```

## Movimiento de portada y proyectos

La portada conserva el nombre y el texto visibles desde la primera pintura. Framer Motion amplía una sola vez la línea de acento. Las tarjetas muestran un riel al recibir foco o puntero. En equipos con puntero fino se elevan 3 px al pasar encima. Los botones desplazan la flecha al recibir foco y responden al presionar.

Con movimiento reducido, el estado visual aparece de inmediato. El foco conserva el contorno y el subrayado. Las acciones táctiles conservan al menos 44 px de alto. [Guía de movimiento de Chrome](https://developer.chrome.com/docs/modern-web-guidance)

## 6. Transferencia a otras landings (CC / Vayla / Studio Link)

La **técnica** System transfiere (bevel `clip-path`, glow-border, mono labels,
glass blur) pero **el color NO**: cada marca usa su paleta (CC azul `#1f4bff`,
SL su azul/slate, Vayla su kit). El cian es exclusivo de fercontreras.
Contexto detallado: `apocalipsis/angels/_LANDING-KNOWLEDGE-BRIDGE.md`.

## 7. Reading typography and access (2026-12-05)

- Root font size is 16px on every width (it was 14px below 768px). Body copy is at least 16px; labels and mono meta never go below 12px (0.75rem).
- Prose paragraphs cap at `62ch` (about 65-70 characters per line); on phones the nested wrappers lose horizontal padding below 480px so text gets the width.
- `CcAccess` (Home hero and About bio) links straight to the Contreras Code cases, the monthly support section and the contact form, using the copy already published on contrerascode.com.
