import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const es = language === 'es';
  const blog = 'https://blog.fercontreras.com/' + (es ? '' : 'en/');
  return (
    <header className="profile-header">
      <div className="profile-wrap">
        <Link className="profile-logo" to="/" aria-label={t('common.nav.home')}>fc<span>.</span></Link>
        <nav aria-label={es ? 'Principal' : 'Main'}>
          {pathname === '/' ? <>
            <a href="#products">{es ? 'Productos' : 'Products'}</a>
            <Link to="/projects">{t('common.nav.projects')}</Link>
            <a href="#agency">{es ? 'Agencia' : 'Agency'}</a>
          </> : <>
            <NavLink to="/about">{t('common.nav.about')}</NavLink>
            <NavLink to="/projects">{t('common.nav.projects')}</NavLink>
            <NavLink to="/now">{t('common.nav.now')}</NavLink>
          </>}
          <a href={blog}>Blog</a>
          <a href={blog + 'dance/'}>{es ? 'Baile' : 'Dance'}</a>
        </nav>
        <Link to="/contact">{t('common.nav.contact')} ↗</Link>
        <div aria-label={es ? 'Idioma' : 'Language'} role="group">
          {['es', 'en'].map(id =>
            <button key={id} aria-pressed={id === language} lang={id}
              onClick={() => setLanguage(id)}>{id.toUpperCase()}</button>
          )}
        </div>
      </div>
    </header>
  );
}
