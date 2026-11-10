# blog.fercontreras.com en Astro — factory (cómo se construye)

> **v2 · 10-nov-2026** · Lo que dice QUÉ se construye vive en [`spec.md`](spec.md); cómo se ve, en [`design.md`](design.md).
> Este archivo es la línea de producción: pasos en orden, qué cuenta como hecho en cada uno y la única pausa.

## Las reglas de la línea

1. **Secuencial, sin preguntar.** Una sola sesión (ésta) construye T0→T11 en orden. Si un paso falla, se arregla y se repite; no se salta.
2. **Una sola pausa: P-DEPLOY.** Nada sale de la Mac antes: ni `git push`, ni repo en GitHub, ni `vercel deploy` (tampoco de preview), ni DNS.
3. **Cada paso cierra con su comando de «hecho».** Si el comando no da lo esperado, el paso no está hecho.
4. **Commit local por paso**, en inglés, por ruta explícita (`git add <rutas>`). Prohibido `reset`, `stash`, `checkout --`, `clean`, `restore`.
5. **Dudas que no bloquean** se anotan en la tabla «Dudas en el camino» de abajo y se sigue. Se le presentan juntas en P-DEPLOY.
6. **Si algo se sale del spec** (spec-forge Fase 2.4): fila nueva en spec §7 antes de construirlo; si es visual, boceto primero.
7. Builds pesados con `~/.local/bin/heavy-run`.

## La línea

| Paso | Qué | Hecho cuando |
|---|---|---|
| T0 | `nvm install 22` (última 22.x ≥ 22.23.4) | `node -v` ≥ v22.23.4 |
| T1 | `npm create astro@7.4.10` en `~/Documents/fercontreras/blog` (plantilla mínima, TypeScript strict), `git init -b main`, `.nvmrc`, `.gitignore`, `README.md`, `AGENTS.md` y `CLAUDE.md` (liga a Calidad CC; reglas: inglés en código, `npm run validate` antes de commit, sin push sin sí), `docs/operations/work-map.html` (copia de `preview.html`), `.claude/spec-lens.md` (gates = RNF del spec), copia de los 3 specs a `specs/blog-astro/`. Instalar `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `@astrojs/check`, `@fontsource/{inter,poppins,jetbrains-mono}` en versiones exactas. Script `validate` = `astro check && astro build && node scripts/check-redirects.mjs && node scripts/check-no-js.mjs` | `npm run build` verde y `git log` con 1 commit |
| T2 | `src/styles/tokens.css` y `global.css` (design.md §2–3) | `grep -c -- "--sys-" src/styles/tokens.css` ≥ 15 |
| T3 | Layouts y componentes (design.md §4): `BaseLayout`, `PostLayout`, `SiteHeader`, `SiteFooter`, `SystemPanel`, `SystemBadge`, `PostCard`, `Prose` | build verde; página de muestra renderiza en `astro dev` |
| T4 | `src/content.config.ts` con la colección `posts` (esquema del spec §6 Datos) y helper `getPublishedPosts()` que filtra `draft` en producción | E3 pasa |
| T5 | `index.astro`, `posts/[slug].astro`, `tags/[tag].astro`, con 2 posts de prueba en `src/content/posts/_fixtures/` (excluidos del build de prod por el loader) | E1, E2, E8 pasan |
| T6 | `EmptyState.astro` y `404.astro` | E4, E9 pasan |
| T7 | `rss.xml.js`, sitemap, `public/robots.txt`, `public/llms.txt`, OG por página, JSON-LD, `public/og.png` (generada con script, como la de www) | E5, E6, E10 pasan |
| T8 | `vercel.json` con los 301 de spec D5 (+ `/index.xml` → `/rss.xml`) y `scripts/check-redirects.mjs` que compara `vercel.json` contra la tabla del spec | E7 (parte local) pasa |
| T9 | **En solo-blog**, rama `feat/blog-link`: enlace «Blog» en `Navbar.jsx` (externo, `https://blog.fercontreras.com`), los 2 bloques en `impossible-list.js` y su traducción, liga en `public/llms.txt` | E11 pasa; `npm run validate` de solo-blog verde |
| T10 | Post de arranque con `draft: true`, escrito con el skill `fernando-voice` | archivo existe; E3 confirma que no sale en el build |
| T11 | Verificación final (abajo) y correcciones | todos los números de la tabla «Verificación» en verde |

### T11 · Verificación

| Gate | Comando | Pasa si |
|---|---|---|
| RNF-01 | `npx lighthouse http://localhost:4321/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo` y lo mismo en un post de prueba | ≥ 95 en las 4 |
| RNF-02 | `npx @axe-core/cli` en `/`, post, tag, 404 | 0 serious/critical |
| RNF-03 | `node scripts/check-no-js.mjs` | 0 `<script>` ejecutables en `dist/posts/**` |
| RNF-04 | navegador real (pestaña del panel de Claude) a 375/768/1280: `document.documentElement.scrollWidth <= innerWidth` | true en los tres |
| RNF-05 | `grep -rnE "#[0-9a-fA-F]{3,8}\b" src --include=*.astro --include=*.css \| grep -v tokens.css` | vacío |
| RNF-06 | `npm ci && npm run validate` | exit 0 |
| UX | revisión Carnage (`carnage-page`) a 375, 768 y 1280 en `/`, post, vacío y 404; se corrige lo que encuentre | sin hallazgos abiertos; se registra qué vio Carnage y qué es mío |
| www | `npm run validate` en solo-blog (rama `feat/blog-link`) + vista real de la barra y la Impossible List | verde y se ve |


## Skills y agentes por paso

| Paso | Skill / agente | Qué aporta |
|---|---|---|
| Todos | Calidad CC (`QUALITY-STANDARD.md`) | 8 áreas, estados PASS/FAIL/UNKNOWN/N/A, mapa de trabajo |
| T1 | `spec-forge` (lens nuevo) | `.claude/spec-lens.md` con los gates del spec |
| T2–T6 | `design-system` · `ui-ux-pro-max` (apoyo) | heredar el System de www; accesibilidad y alternativas |
| T7 | `egeo` · `venom-seo` (sólo lectura) | JSON-LD, llms.txt, sitemap pensados para buscadores y LLMs |
| T10 | `fernando-voice` · `humanizer-es` | el post de arranque en tu voz, sin tono de IA |
| T11 | 🩸 `carnage-page` (subagente) | revisión UX con la página renderizada |
| T11 | `factory-verifier` (subagente, sólo lectura) | corre las pruebas por su cuenta y dice si la construcción rompió algo |
| Después de cada paso | este mapa (`work-map.html`) | se actualiza en el mismo archivo |
| Cierre | `focus-supernova` · `kb` | retro y lo reutilizable al kb |

Figma: no se usa para construir (spec D13). Se puede sacar una copia del preview para comentar, si la pides.

## 🛑 P-DEPLOY — la única pausa

Cuando T11 está verde, le presento a Fernando **una sola tarjeta** con:

1. Capturas de `/`, un post y la 404 a 375, 768 y 1280, y los números de la verificación.
2. El post de arranque completo, para que diga **publicar / no publicar**.
3. Las dudas anotadas en el camino (si hay).
4. Este checklist, que se ejecuta en orden **sólo con su sí**:

| # | Acción | Quién | Verificación |
|---|---|---|---|
| D-1 | `gh repo create fercreek/fercontreras-blog --public --source . --push` | Claude | `gh repo view` |
| D-2 | Abrir el issue del spec en ese repo (con «Hecho cuando:») | Claude | `gh issue list` |
| D-3 | `vercel link` + `vercel git connect`: proyecto `fercontreras-blog` ligado al repo | Claude | `vercel project ls` |
| D-4 | Deploy de preview y prueba: E7 con `curl -sI` contra la URL de preview, Lighthouse rápido | Claude | 5 URLs viejas → 301 correcto |
| D-5 | `vercel domains add blog.fercontreras.com` al proyecto | Claude | Vercel pide el CNAME |
| D-6 | En Cloudflare → DNS → registro `blog`: tipo **CNAME**, valor **`cname.vercel-dns.com`**, proxy **apagado (nube gris)** | Fernando en el panel (o Claude si da un token con permiso DNS:Edit de la zona) | `dig +short blog.fercontreras.com` devuelve IPs de Vercel |
| D-7 | Promover a producción (`vercel --prod` o el push a `main` ya lo hizo) | Claude | `curl -sI https://blog.fercontreras.com/` → 200, `server: Vercel` |
| D-8 | solo-blog: merge `feat/blog-link` → `main` y push (deploy de www por Vercel) | Claude | barra de www con «Blog»; `/impossible-list` muestra La Habana |
| D-9 | Verificación en producción: E7 y E9 contra el dominio real, RSS abre | Claude | todo verde |

**Rollback** (si algo sale mal entre D-6 y D-9): en Cloudflare el registro `blog` regresa a lo
que tiene hoy (se copia su valor exacto en D-6, antes de tocarlo) y el Hugo de Netlify vuelve a
responder. En www: `vercel rollback` al deploy anterior.

**Después, cada uno con su propio sí, otro día:** apagar el sitio de Netlify (esperar 7 días con
el DNS nuevo) · archivar `fercreek/personal-blog`, `fercreek/fercreek.github.io`, `fercreek/blog-app`.

## Dudas en el camino

| # | Duda | Qué hice mientras | Se decide en P-DEPLOY |
|---|---|---|---|
| — | (vacía al arrancar) | | |

## Tiempo

9.7 h de construcción según spec §7, en una sesión. La pausa no tiene reloj: espera a Fernando.
