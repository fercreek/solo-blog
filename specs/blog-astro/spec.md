# blog.fercontreras.com en Astro — spec

> **v1 · 10-nov-2026** · Nivel: completo · Cliente: Fernando (sitio propio) · Tarjeta: `blog-personal-dejar-un-solo-sitio-vigent`
> Hermanos: [`factory.md`](factory.md) (cómo se construye, paso a paso) · [`design.md`](design.md) (cómo se ve)
> **Única pausa:** antes de desplegar (factory §P-DEPLOY). Todo lo anterior corre sin input.

| Estado | Tarea | Dónde quedó |
|:--:|---|---|
| ⏳ | Revisión de estos 3 specs por Fernando | esperando su sí |
| ⬜ | T1–T11 construcción local | ver factory.md |
| 🛑 | P-DEPLOY — repo en GitHub, Vercel, DNS, deploy de www | espera aprobación |
| 🔗 | issue del spec | se abre en `fercreek/fercontreras-blog` en P-DEPLOY (el repo aún no existe) |
| 🔗 | Apagar Netlify y archivar `personal-blog`, `fercreek.github.io`, `blog-app` | después, cada uno con su sí |

---

## 1 · El pedido, en palabras de Fernando

> «quiero ambos blogs. Fer Contreras y blog.fercontreras […] puedes proponerme algo nuevo […]
> renovado con algún framework o librería y podemos empezar desde cero» (10-nov-2026)
>
> «la idea es migrar lo que está y reapuntar el DNS, montarlo en Vercel […] que tú hagas la
> construcción de todo esto secuencial sin mi input […] Iterar localmente y luego ya que quede
> listo, desplegarlo. Esa parte sí ocupa mi aprobación. Pero que de una vez solamente sea la pausa
> para eso.» (10-nov-2026)

## 2 · Cómo se midió, y qué no se pudo medir

- Sitio viejo: `curl` a las 8 URLs de su `sitemap.xml` y a `index.xml` (10-nov-2026). Las 8 responden 200.
- Fuente del sitio viejo: clon de `fercreek/personal-blog` (47 commits, último 26-feb-2025) y su historia completa (`git log --all`).
- Sitio nuevo: código de este repo (`src/data/*.js`, `src/App.jsx`) y `curl` a `www.fercontreras.com`.
- DNS: `dig` de NS, `blog.`, `www.` y apex. Cabeceras con `curl -I`.
- Versiones: `npm view` el 10-nov-2026.
- **No se pudo medir:** la cuenta de Cloudflare (sin token en esta sesión; el clasificador frenó buscarlo) ni el sitio de Netlify por dentro. Todo lo de DNS sale de lo que responde públicamente.

## 3 · Lo que ya existe, verificado

| Pieza | Estado | Dónde |
|---|---|---|
| Contenido del Hugo viejo | 5 páginas, **0 posts** | `content/{about,now,my-impossible-list,projects,contact}.md`. El único post de la historia, `posts/my-first-post.md` (23-mar-2019), es un borrador vacío: `draft = true`, `title = ""`, sin cuerpo |
| About, Now, Impossible List en www | YA EXISTE, más nuevo que el viejo | `src/data/about.js`, `now.js` (actualizado 27-dic-2025), `impossible-list.js`. Las 8 competencias de Brisa 2024, las charlas FIME/Code Crafters y el hackathon ya están |
| Lo que tiene el viejo y www no | **2 bloques** de la Impossible List | «To-do Check-in» (Zacatecas, León GTO, La Habana, Cali) y «Live for a while in» (Polonia, Francia, Italia). Comprobado con un diff de líneas viejo contra `impossible-list.js` |
| Redes del viejo | Facebook, Twitter, GitHub, LinkedIn | www tiene GitHub y LinkedIn en Contact; Twitter sólo en `PageHead.jsx` (meta). Facebook no |
| Avatar | `static/images/me.png` | en el clon de `personal-blog` |
| Diseño de la marca | YA EXISTE | `src/styles/systemTokens.js` + `DESIGN.md` de este repo (System de Solo Leveling, cian). Se porta, no se inventa (design.md) |
| Hosting de www | Vercel, proyecto «personal-blog» | apex `216.198.79.1` redirige a `www` (`server: Vercel`) |
| Hosting de blog. | **Netlify**, detrás del proxy de Cloudflare | `cache-status: "Netlify Edge"`, `server: cloudflare`. No es GitHub Pages aunque el `publishDir` del Hugo diga `fercreek.github.io` |
| NS de la zona | Cloudflare | `hera.ns.cloudflare.com`, `guy.ns.cloudflare.com` |
| Vercel CLI | 50.37.3, sesión `fercreek` | `vercel whoami` |
| kb | sin notas de Astro ni del blog | `grep -ril astro ~/Documents/kb/wiki` vacío |

## 4 · El hallazgo que define el trabajo

**blog.fercontreras.com nunca tuvo un post en 7 años.** Es un duplicado viejo (sep-2024) de
About/Now/Impossible List, que www ya tiene más al día. «Migrar lo que está» no significa copiar
esas páginas: copiarlas daría dos versiones del mismo perfil, una vieja, compitiendo en Google.
Lo que sí hay que migrar sin perder nada: **las URLs viejas** (que nadie llegue a un 404) y **los
dos bloques** que sólo tiene el viejo.

Entonces el blog nuevo nace como **el lugar para escribir** (posts) y www sigue siendo el perfil.

Segundo hallazgo, técnico: **Astro 7.4.10 pide Node ≥ 22.23.4** y la Mac tiene 22.18.0
(`~/.nvm/versions/node/`: 16, 20, 22.18). La construcción instala la última de Node 22 con nvm
y fija `.nvmrc`; Vercel ya usa 22.x o 24.x.

## 5 · Decisiones tomadas (mi pick; se confirman al aprobar estos specs)

| ID | Decisión | Alternativa descartada y por qué |
|---|---|---|
| D1 | **Astro 7.4** en modo estático, con Content Collections, MDX, `@astrojs/rss`, `@astrojs/sitemap`. Sin React en el blog | Next.js: sobra para un blog sin usuarios. Hugo/Eleventy: funcionan, pero no ganan nada |
| D2 | Repo nuevo **`fercreek/fercontreras-blog`**, en `~/Documents/fercontreras-blog`. Se construye local; GitHub se crea en P-DEPLOY | Monorepo dentro de solo-blog: mezcla Vite/React con Astro y dos deploys en un repo |
| D3 | Proyecto nuevo de Vercel **`fercontreras-blog`**, en la misma cuenta que «personal-blog», ligado al repo (deploy al hacer push a `main`) | Seguir en Netlify: sería el único sitio de Fernando ahí |
| D4 | DNS: el registro `blog` de Cloudflare pasa a **`CNAME cname.vercel-dns.com`, sólo DNS (nube gris)**, igual que el resto de dominios de Vercel. Se hace en P-DEPLOY | Dejar el proxy naranja: Vercel recomienda nube gris para emitir el certificado sin pelear con Cloudflare |
| D5 | **blog. = posts.** Las URLs viejas mandan 301 a su página en www: `/about/`→`/about`, `/now/`→`/now`, `/my-impossible-list/`→`/impossible-list`, `/projects/`→`/projects`, `/contact/`→`/contact`. `/categories/` y `/tags/` → `/` del blog | Copiar las 5 páginas al blog: perfil duplicado y viejo |
| D6 | Los **2 bloques** faltantes se agregan a la Impossible List de www (`impossible-list.js` y su traducción). Sale en el mismo P-DEPLOY | Dejarlos fuera: se pierden al apagar Netlify |
| D7 | **Post de arranque:** escribo uno en la voz de Fernando (skill `fernando-voice`): por qué vuelve el blog y qué va a escribir. Va con `draft: true`; **sólo se publica si lo apruebas en P-DEPLOY**. Si no, el blog sale con su estado vacío diseñado | Inventar varios posts: contenido falso con su nombre |
| D8 | Idioma: cada post declara `lang: es` o `lang: en` y el `<html lang>` lo sigue. Interfaz del blog en español | Interfaz bilingüe con selector: www ya lo tiene; para un blog con 1 post es trabajo sin uso |
| D9 | Diseño: **hereda el System de www** (tokens portados a variables CSS, bisel, mono, cian), con una columna de lectura de ~68 caracteres. Sólo tema oscuro, igual que www | Diseño propio: la regla global manda heredar el del proyecto |
| D10 | Ligas cruzadas: el encabezado del blog liga a www; la barra de www gana un enlace «Blog» → blog. (cambio en solo-blog, sale en P-DEPLOY) | Sin liga: el blog quedaría huérfano |
| D11 | Sin comentarios ni analítica de terceros. Fuentes con `@fontsource` (servidas desde el propio sitio) | Disqus estaba configurado en el Hugo y nunca se usó |
| D12 | Los posts se escriben en Markdown/MDX en `src/content/posts/`. Publicar = commit + push a `main` | CMS: no hace falta con un autor |

## 6 · Análisis de requerimientos

**Actores:** Fernando (escribe y publica con un commit) · lector (lee, se suscribe por RSS) · buscadores y LLMs (indexan) · quien tiene una liga vieja de blog. (debe caer en la página correcta).

### Funcionales

| ID | El sistema debe… | Tarea | Escenario |
|---|---|---|---|
| RF-01 | Listar los posts publicados, del más nuevo al más viejo, con fecha, título y resumen | T5 | E1 |
| RF-02 | Mostrar cada post en `/posts/<slug>/` con título, fecha, tiempo de lectura, idioma y cuerpo | T5 | E2 |
| RF-03 | Nunca publicar un post con `draft: true` en el build de producción | T4 | E3 |
| RF-04 | Mostrar un estado vacío digno cuando no hay posts publicados | T6 | E4 |
| RF-05 | Publicar RSS en `/rss.xml` con los posts publicados | T7 | E5 |
| RF-06 | Publicar `sitemap-index.xml`, `robots.txt` y `llms.txt` | T7 | E6 |
| RF-07 | Responder 301 desde cada URL vieja a su equivalente en www (tabla D5) | T8 | E7 |
| RF-08 | Dar etiquetas a los posts y una página por etiqueta en `/tags/<tag>/` | T5 | E8 |
| RF-09 | Página 404 propia con liga a inicio y a www | T6 | E9 |
| RF-10 | Meta OG/Twitter y JSON-LD `BlogPosting` por post, `Blog` en el inicio | T7 | E10 |
| RF-11 | www gana el enlace «Blog» en la barra y los 2 bloques de la Impossible List | T9 | E11 |

### No funcionales

| ID | Requisito | Cómo se mide |
|---|---|---|
| RNF-01 | Rápido | Lighthouse móvil ≥ 95 en Performance, Accessibility, Best Practices y SEO en `/` y en un post (`npx lighthouse` contra `astro preview`) |
| RNF-02 | Accesible | axe: 0 hallazgos `serious`/`critical` en `/`, post, tag y 404 (`@axe-core/cli`) |
| RNF-03 | Cero JavaScript en las páginas de lectura | `grep -c "<script" dist/posts/*/index.html` = 0 (sólo se permite el JSON-LD `type="application/ld+json"`) |
| RNF-04 | Se ve bien en 390, 768 y 1280 px | `scrollWidth <= innerWidth` en los tres anchos, medido en el navegador real (lección del `_LEARNING_LOG`: nunca con `chrome --screenshot`) |
| RNF-05 | Hereda el diseño de www | cada color y medida sale de las variables de `src/styles/tokens.css`; `grep -E "#[0-9a-fA-F]{3,6}" src/components src/layouts src/pages` = 0 fuera de tokens.css |
| RNF-06 | Build reproducible | `npm ci && npm run build` sin errores ni warnings de `astro check`, con `.nvmrc` = Node 22 ≥ 22.23.4 |
| RNF-07 | Código en inglés | comentarios, rutas y nombres en inglés (hook `english-comments`) |
| RNF-08 | Contraste | texto y fondo ≥ 4.5:1 (axe lo cubre; los tokens `text #E8F1FF` y `muted #94A8C4` sobre `#05070D` ya pasan) |

### Reglas de negocio

- RN-1: www es la única fuente del perfil (About, Now, Impossible List, Projects, Contact). El blog no los duplica.
- RN-2: nada sale a producción sin el sí de Fernando en P-DEPLOY.
- RN-3: un post sin `title`, `date` o `description` rompe el build (esquema de la colección).
- RN-4: la URL de un post no cambia una vez publicado (slug = nombre del archivo).

### Datos

Sin base de datos. Contenido en archivos: `src/content/posts/*.md(x)`. Esquema:
`title: string`, `description: string (≤160)`, `date: date`, `updated?: date`, `lang: 'es'|'en'`,
`tags: string[]`, `draft: boolean (default false)`.

### Supuestos y dependencias

- Fernando tiene acceso a Cloudflare para el cambio de un registro (o me da un token en P-DEPLOY).
- La cuenta de Vercel `fercreek` puede crear un proyecto más (plan actual).
- Netlify sigue sirviendo el viejo hasta que el DNS cambie: no hay hueco de servicio.

### Cotejo «hoy / nuevo»

| Hoy en blog. | Nuevo | ¿Igual? |
|---|---|---|
| `/` tarjeta con nombre y tagline | `/` lista de posts + presentación corta con liga a www | cambia a propósito (D5) |
| `/about/` | 301 → www `/about` | ✅ contenido más nuevo |
| `/now/` (sep-2024) | 301 → www `/now` (dic-2025) | ✅ |
| `/my-impossible-list/` | 301 → www `/impossible-list` + 2 bloques agregados (D6) | ✅ nada se pierde |
| `/projects/` («Nothing to see here») | 301 → www `/projects` | ✅ |
| `/contact/` (correo) | 301 → www `/contact` | ✅ |
| `/index.xml` (RSS de páginas) | 301 → `/rss.xml` | ✅ |
| Redes en el pie: FB, Twitter, GitHub, LinkedIn | Pie con GitHub, LinkedIn y RSS | Facebook y Twitter salen a propósito: www tampoco los muestra |
| Avatar `me.png` | No se usa (el blog no lleva foto; www sí) | a propósito |

## 7 · El trabajo (detalle y orden en factory.md)

| Tarea | Qué | Archivos | Horas |
|---|---|---|---:|
| T0 | Node 22 ≥ 22.23.4 con nvm, `.nvmrc` | `~/Documents/fercontreras-blog/.nvmrc` | 0.2 |
| T1 | Crear el proyecto Astro, git local, `CLAUDE.md`, `.claude/spec-lens.md` | raíz del repo nuevo | 0.5 |
| T2 | Tokens y estilos base portados de www | `src/styles/tokens.css`, `global.css` | 0.7 |
| T3 | Layouts y componentes (design.md §4) | `src/layouts/*`, `src/components/*` | 2.0 |
| T4 | Colección `posts` con esquema y filtro de borradores | `src/content.config.ts` | 0.4 |
| T5 | Páginas: inicio, post, etiqueta | `src/pages/index.astro`, `posts/[slug].astro`, `tags/[tag].astro` | 1.5 |
| T6 | Estado vacío y 404 | `src/components/EmptyState.astro`, `src/pages/404.astro` | 0.4 |
| T7 | RSS, sitemap, robots, llms.txt, OG, JSON-LD, imagen OG | `src/pages/rss.xml.js`, `public/*`, `astro.config.mjs` | 1.0 |
| T8 | Redirecciones 301 y su prueba | `vercel.json`, `scripts/check-redirects.mjs` | 0.4 |
| T9 | www: enlace «Blog» + 2 bloques de la Impossible List | solo-blog: `Navbar.jsx`, `impossible-list.js`, `impossibleListTranslations.js` | 0.5 |
| T10 | Post de arranque (borrador) | `src/content/posts/<slug>.md` | 0.5 |
| T11 | Verificación: gates RNF + revisión UX Carnage + correcciones | — | 1.5 |
| **Total** | | | **9.6** |

## 8 · Escenarios (contrato)

| ID | Entrada | Esperado | Comando |
|---|---|---|---|
| E1 | 2 posts de prueba con fechas distintas | el más nuevo sale primero en `/` | `npm run build && grep -o 'data-post-slug="[^"]*"' dist/index.html` |
| E2 | post `hello-test.md` | `dist/posts/hello-test/index.html` con `<h1>`, `<time datetime=`, tiempo de lectura | `test -f` + `grep` |
| E3 | post con `draft: true` | no aparece en `dist/` ni en `rss.xml` | `! grep -r "<slug-borrador>" dist/` |
| E4 | cero posts publicados | `/` muestra el estado vacío y build verde | build con la carpeta vacía |
| E5 | 2 posts | `rss.xml` válido con 2 `<item>` | `xmllint --noout dist/rss.xml && grep -c "<item>" dist/rss.xml` |
| E6 | build | existen `sitemap-index.xml`, `robots.txt`, `llms.txt` | `ls dist/` |
| E7 | cada URL vieja de la tabla D5 | 301 y `location` correcto | `node scripts/check-redirects.mjs` (lee `vercel.json` y compara contra la tabla); en P-DEPLOY con `curl -sI` contra la URL de preview |
| E8 | post con `tags: [dance]` | `/tags/dance/` lista ese post | `grep` en `dist/tags/dance/index.html` |
| E9 | `/no-existe` | 404 propia con liga a `/` y a www | `astro preview` + `curl -s -o /dev/null -w "%{http_code}"` = 404 |
| E10 | post | `og:title`, `og:description`, `og:image` y JSON-LD `BlogPosting` | `grep` |
| E11 | www local | barra con «Blog» → `https://blog.fercontreras.com`; Impossible List con los 2 bloques | `npm run build` en solo-blog + `grep -c "La Habana" dist/**/*.js` ≥ 1 |

E1–E11 fallan hoy: el repo no existe y www no tiene esos cambios.

## 9 · Ripple

- `www.fercontreras.com`: cambia su barra y su Impossible List (T9) → su deploy entra en P-DEPLOY.
- `llms.txt` y `sitemap.xml` de www: agregar la liga al blog (T9).
- Google: las URLs viejas de blog. pasan a www con 301; el perfil viejo deja de competir con el nuevo.
- Netlify: queda sin tráfico al cambiar el DNS. Se apaga después, con su propio sí.

## 10 · Lo que NO entra, con razón

- Rediseñar www: fuera del pedido.
- Migrar el blog a otro dominio o subruta (`www/blog`): Fernando pidió los dos sitios.
- Comentarios, newsletter, analítica: nadie lo pidió y suma JS y cookies (D11).
- Escribir más de un post: el contenido es de Fernando (D7).
- Apagar Netlify y archivar los 3 repos viejos: cada uno pide su sí, después del deploy.
- Interfaz bilingüe con selector (D8).

## 11 · 🔴 Lo que NO sé / NO verifiqué

- **Acceso a Cloudflare:** no sé si hay un token usable desde la Mac. Si no, en P-DEPLOY el cambio del registro lo haces tú en el panel (1 registro, 1 minuto; los pasos exactos van en factory §P-DEPLOY).
- **Qué hay dentro del sitio de Netlify:** si tiene redirecciones o formularios propios. Por lo que responde, sólo sirve el Hugo.
- **Plan de Vercel:** no revisé si el plan limita proyectos; con `vercel project ls` se mira en T1.
- **Que Astro 7.4.10 corra sin sorpresas en Node 22.23+:** lo sé por `npm view`, no lo he instalado todavía. Si falla, T0 pasa a Node 24 LTS.
- **Tráfico real de blog.:** sin analítica no sé cuánta gente llega por ligas viejas. Por eso todas llevan 301.

## 12 · Preguntas abiertas

Ninguna bloquea la construcción. Lo que decides en P-DEPLOY (factory) es: desplegar sí/no y publicar el post de arranque sí/no.

## 13 · Criterio de listo

Listo para P-DEPLOY cuando E1–E11 pasan en local, RNF-01 a RNF-08 dan sus números y la revisión
UX de Carnage no deja hallazgos abiertos. Listo de verdad cuando, después del deploy,
`curl -sI https://blog.fercontreras.com/` da 200 desde Vercel y las 5 URLs viejas dan 301 a www.
