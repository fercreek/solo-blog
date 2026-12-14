import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/Layout'
import LazyPageLoader from './components/LazyPageLoader'
import { LanguageProvider } from './contexts/LanguageContext'
import './App.css'

// Lazy load pages for better performance
import HomePage from './pages/HomePage'
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ImpossibleListPage = lazy(() => import('./pages/ImpossibleListPage'))
const NowPage = lazy(() => import('./pages/NowPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const SystemPage = lazy(() => import('./pages/SystemPage'))

function App({ router = BrowserRouter }) {
  const Router = router
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Router>
        <Layout>
          <LazyPageLoader>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/impossible-list" element={<ImpossibleListPage />} />
              <Route path="/system" element={<SystemPage />} />
              <Route path="/now" element={<NowPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </LazyPageLoader>
        </Layout>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  )
}

export default App
