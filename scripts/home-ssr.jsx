import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ServerStyleSheet } from 'styled-components';
import App from '../src/App';
import { pageLoaders } from '../src/pages/loaders';

export async function render(path = '/') {
  // Server rendering cannot wait for lazy pages, so the page is loaded first.
  const load = pageLoaders[path];
  if (!load && path !== '/') throw Error('No page for sitemap route: ' + path);
  const pages = load && { [path]: (await load()).default };
  const sheet = new ServerStyleSheet();
  const helmetContext = {};
  const router = ({ children }) => <StaticRouter location={path}>{children}</StaticRouter>;
  try {
    const markup = renderToString(sheet.collectStyles(
      <App router={router} pages={pages} helmetContext={helmetContext} />
    ));
    if (!markup.includes('<h1')) throw Error('Page without h1: ' + path);
    if (path === '/' && !markup.includes('id="products"')) throw Error('Incomplete homepage');
    return { markup, styles: sheet.getStyleTags(), helmet: helmetContext.helmet };
  } finally {
    sheet.seal();
  }
}
