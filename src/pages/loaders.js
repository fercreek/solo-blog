// Code-split pages. The keys are the routes; the home page ships in the main bundle.
export const pageLoaders = {
  '/about': () => import('./AboutPage'),
  '/projects': () => import('./ProjectsPage'),
  '/impossible-list': () => import('./ImpossibleListPage'),
  '/system': () => import('./SystemPage'),
  '/now': () => import('./NowPage'),
  '/contact': () => import('./ContactPage'),
}
