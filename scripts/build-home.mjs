import { build } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';

const dir = 'node_modules/.cache/profile-ssr';
await build({
  configFile: false, publicDir: false, esbuild: { jsx: 'automatic' },
  ssr: { noExternal: ['react-helmet-async','styled-components'] },
  build: { ssr: 'scripts/home-ssr.jsx', outDir: dir, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'render.mjs' } } }
});
const { render } = await import('../' + dir + '/render.mjs');
const { markup, styles } = await render();
const file = 'dist/index.html';
const html = readFileSync(file, 'utf8').replace('</head>', () => styles + '</head>')
  .replace('<div id="root"></div>', () => '<div id="root" data-ssr="es">' + markup + '</div>');
if (!html.includes('data-ssr="es"')) throw Error('Missing mounting point');
writeFileSync(file, html);
