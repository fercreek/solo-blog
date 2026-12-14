import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ServerStyleSheet } from 'styled-components';
import App from '../src/App';

export function render() {
  const sheet = new ServerStyleSheet();
  try {
    const markup = renderToString(sheet.collectStyles(<App router={StaticRouter} />));
    if (!markup.includes('<h1') || !markup.includes('id="products"')) throw Error('Incomplete homepage');
    return { markup, styles: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}
