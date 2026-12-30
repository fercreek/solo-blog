import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

const PAGES = [['/', 'home'], ['/about', 'about'], ['/projects', 'projects'], ['/impossible-list', 'impossibleList'], ['/system', 'system'], ['/now', 'now'], ['/contact', 'contact']];

const Footer = () => {
  const { t, language } = useTranslation();
  return (
    <footer className="profile-footer">
      <div className="profile-wrap">
        <nav aria-label={language === 'es' ? 'Pie de página' : 'Footer'}>
          {PAGES.map(([path, key]) => <Link key={path} to={path}>{t(`common.nav.${key}`)}</Link>)}
        </nav>
        <p>© {new Date().getFullYear()} Fernando Contreras. {t('common.footer.copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;
