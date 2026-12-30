import { PillLink } from '../components/Page';
import Monterrey from '../components/Monterrey';
import { useLanguage } from '../contexts/LanguageContext';

const COPY = {
  es: { title: 'Esta página no existe', text: 'La liga puede ser vieja o estar mal escrita.', home: 'Ir al inicio' },
  en: { title: 'This page does not exist', text: 'The link may be old or mistyped.', home: 'Go to the home page' },
};

// No PageHead on purpose: dist/404.html already sets the 404 title and noindex, and there is no canonical.
const NotFoundPage = () => {
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.es;
  return (
    <div className="pg">
      <header className="pg-hero stage">
        <Monterrey />
        <div className="pg-wrap" style={{ paddingBottom: 48 }}>
          <h1 className="pg-title is-long">{copy.title}</h1>
          <div className="pg-hero-text">
            <p className="lede">{copy.text}</p>
            <div className="pg-actions"><PillLink primary href="/">{copy.home}</PillLink></div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default NotFoundPage;
