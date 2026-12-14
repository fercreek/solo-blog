import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'Fernando Contreras';
const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://www.fercontreras.com';
const DEFAULT_DESCRIPTION = 'Fernando Contreras, Monterrey. Software engineering, products and dance.';

const PageHead = ({ title, description }) => {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const canonicalUrl = `${SITE_URL.replace(/\/$/, '')}${pathname}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Agentic AI Architect`;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <link rel="canonical" href={canonicalUrl} />
      <meta name="description" content={metaDescription} />
      <meta property="og:locale" content={language === 'es' ? 'es_MX' : 'en_US'} />
      <meta property="og:locale:alternate" content={language === 'es' ? 'en_US' : 'es_MX'} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
    </Helmet>
  );
};

export default PageHead;
