import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof document === 'undefined' || document.getElementById('root')?.dataset.ssr) return 'es';
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage === 'en' ? 'en' : 'es';
  });

  useEffect(() => {
    if (localStorage.getItem('language') === 'en') setLanguage('en');
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const selectLanguage = value => {
    localStorage.setItem('language', value);
    setLanguage(value);
  };

  const toggleLanguage = () => {
    selectLanguage(language === 'en' ? 'es' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: selectLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
