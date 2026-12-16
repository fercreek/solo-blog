import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { pageLoaders } from './pages/loaders'

const app = pages => (
  <StrictMode>
    <App pages={pages} />
  </StrictMode>
)
const root = document.getElementById('root')
if (root.dataset.ssr && location.pathname === '/') hydrateRoot(root, app())
else {
  // Other prerendered pages are rendered again rather than hydrated. Load the page
  // first so the static content is not swapped for the loading spinner.
  const path = location.pathname.replace(/(.)\/+$/, '$1')
  const load = root.dataset.ssr && pageLoaders[path]
  const mount = pages => {
    delete root.dataset.ssr // lets the saved language apply on the first render
    createRoot(root).render(app(pages))
  }
  if (load) load().then(page => mount({ [path]: page.default }), () => mount())
  else mount()
}
