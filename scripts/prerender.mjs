// CI-native prerender: serve the built dist with `vite preview`, render each
// route with puppeteer (bundled Chromium; skipped where it cannot launch), and write the
// fully-rendered HTML to dist/<route>/index.html so crawlers and AI agents get
// content + JSON-LD without executing JS.
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { translations } from '../src/translations/index.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PORT = 4178;
const ROUTES = ['/', '/about', '/projects', '/system', '/now', '/contact', '/impossible-list'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// A build host without Chromium must still emit unique social metadata for deep links.
function fallbackMetadata() {
  const shell = readFileSync(join(ROOT, 'dist/index.html'), 'utf8');
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  for (const route of ROUTES.slice(1)) {
    const page = translations.es[route === '/impossible-list' ? 'impossibleList' : route.slice(1)];
    const title = escape(page.title + ' | Fernando Contreras');
    const description = escape((page.descriptionSeo || page.description).replace('{link}', page.linkText));
    const html = shell
      .replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
      .replace(/(<link rel="canonical"[^>]*href="|<meta property="og:url"[^>]*content=")[^"]*/g, '$1https://www.fercontreras.com' + route)
      .replace(/(<meta (?:name="(?:twitter:)?description"|property="og:description")[^>]*content=")[^"]*/g, '$1' + description)
      .replace(/(<meta (?:name="twitter:title"|property="og:title")[^>]*content=")[^"]*/g, '$1' + title);
    const directory = join(ROOT, 'dist', route);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), html);
  }
}

const preview = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
  cwd: ROOT, stdio: 'ignore',
});

let browser;
try {
  await sleep(3500); // let preview boot
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    });
  } catch (error) {
    // Vercel's build image lacks Chromium's shared libraries (libnspr4.so), and a
    // failed prerender used to fail the whole deploy. Generate per-route metadata instead.
    console.warn('prerender skipped, browser did not launch:', String(error.message).split('\n')[0]);
  }
  if (!browser) {
    fallbackMetadata();
    preview.kill('SIGTERM');
    process.exit(0);
  }
  for (const route of ROUTES.slice(1)) {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', request => request.url().startsWith(`http://127.0.0.1:${PORT}/`) ? request.continue() : request.abort());
    await page.goto(`http://127.0.0.1:${PORT}${route}`, {
      waitUntil: 'networkidle0', timeout: 30000,
    });
    await page.waitForFunction(path => document.querySelector('h1') && document.querySelector('link[rel=canonical]')?.href.endsWith(path), {}, route);
    await page.evaluate(() => document.fonts.ready);
    const html = await page.content();
    await page.close();
    const outDir = route === '/' ? join(ROOT, 'dist') : join(ROOT, 'dist', route);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html);
    console.log('prerendered', route, `(${html.length} bytes)`);
  }
  console.log('✓ prerender complete');
} finally {
  if (browser) await browser.close();
  preview.kill('SIGTERM');
}
