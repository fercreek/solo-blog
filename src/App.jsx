import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createElement, lazy } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/Layout'
import LazyPageLoader from './components/LazyPageLoader'
import { LanguageProvider } from './contexts/LanguageContext'
import './App.css'

// Lazy load pages for better performance
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { pageLoaders } from './pages/loaders'
const lazyPages = Object.fromEntries(Object.entries(pageLoaders).map(([path, load]) => [path, lazy(load)]))

// `pages` overrides lazy pages with already loaded ones (prerender and first paint).
function App({ router = BrowserRouter, pages, helmetContext }) {
  const Router = router
  const routes = { '/': HomePage, ...lazyPages, ...pages }
  return (
    <HelmetProvider context={helmetContext}>
      <LanguageProvider>
        <Router>
        <Layout>
          <LazyPageLoader>
            <Routes>
              {Object.entries(routes).map(([path, page]) => <Route key={path} path={path} element={createElement(page)} />)}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </LazyPageLoader>
        </Layout>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  )
}

export default App
