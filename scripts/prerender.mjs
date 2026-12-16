// Writes every inner page of the sitemap to dist/<route>/index.html as static HTML
// (own head, h1 and body text), plus dist/404.html for unknown paths. It renders
// with React on the server, so it needs no browser on the build host.
// Run after `vite build` and before build-home.mjs: the template is the empty shell.
import { build } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
process.chdir(ROOT);

const outDir = 'node_modules/.cache/profile-ssr';
await build({
  configFile: false, publicDir: false, logLevel: 'warn', esbuild: { jsx: 'automatic' },
  ssr: { noExternal: ['react-helmet-async', 'styled-components'] },
  build: { ssr: 'scripts/home-ssr.jsx', outDir, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'render.mjs' } } }
});
const { render } = await import('../' + outDir + '/render.mjs');

const shell = readFileSync('dist/index.html', 'utf8');
if (!shell.includes('<div id="root"></div>')) throw Error('dist/index.html is not the empty shell');

const routes = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, url]) => new URL(url).pathname)
  .filter(route => route !== '/');

// Entrance animations start at opacity 0; static HTML must be readable without JS.
// The client renders these pages from scratch, so the animations still run.
const reveal = markup => markup.replace(/ style="[^"]*"/g, style =>
  style.includes('opacity:0;') ? style.replace(/opacity:0;|transform:[^;"]*;?/g, '') : style);

for (const route of routes) {
  const { markup, styles, helmet } = await render(route);
  const head = helmet.title.toString() + helmet.meta.toString() + helmet.link.toString();
  if (!head.includes('rel="canonical"')) throw Error('Missing head for ' + route);
  const html = shell
    .replace(/\s*<(?:meta|link)\b[^>]*data-rh="true"[^>]*>/g, '')
    .replace(/<title>[^<]*<\/title>/, () => head)
    .replace('</head>', () => styles + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root" data-ssr="es">' + reveal(markup) + '</div>');
  mkdirSync(join('dist', route), { recursive: true });
  writeFileSync(join('dist', route, 'index.html'), html);
  console.log('prerendered', route);
}

// Vercel serves 404.html with a 404 status. It is the empty shell, so visitors
// still get the same header and footer once the app starts.
writeFileSync('dist/404.html', shell
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<meta property="og:url"[^>]*>/, '')
  .replace(/<title>[^<]*<\/title>/, '<title>404 | Fernando Contreras</title>')
  .replace(/(<meta name="robots" content=")[^"]*/, '$1noindex'));
console.log('✓ prerender complete');
