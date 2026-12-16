import { ContentWrapper, PageContainer, PageDescription, PageHeader, PageTitle } from '../components/PageComponents';
import SystemButton from '../components/SystemButton';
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
    <PageContainer>
      <PageHeader>
        <PageTitle>{copy.title}</PageTitle>
        <PageDescription>{copy.text}</PageDescription>
      </PageHeader>
      <ContentWrapper style={{ textAlign: 'center' }}>
        <SystemButton to="/">{copy.home}</SystemButton>
      </ContentWrapper>
    </PageContainer>
  );
};

export default NotFoundPage;
