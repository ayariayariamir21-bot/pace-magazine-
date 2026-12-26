import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { setAppLanguage } from '@/i18n';
import type { Language } from '@/types/magazine';

export function useLanguage() {
  const { i18n } = useTranslation();
  const language: Language = i18n.language === 'fr' ? 'fr' : 'en';

  const changeLanguage = useCallback((lang: Language) => {
    setAppLanguage(lang);
  }, []);

  return { language, changeLanguage };
}
