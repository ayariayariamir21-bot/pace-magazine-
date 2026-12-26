import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '@/i18n/locales/en.json';
import fr from '@/i18n/locales/fr.json';
import type { Language } from '@/types/magazine';
import { readStorage, writeStorage } from '@/utils/storage';

const LANGUAGE_STORAGE_KEY = 'pace_magazine_lang';

const savedLanguage = readStorage<Language>(LANGUAGE_STORAGE_KEY, 'en');
const initialLanguage: Language = savedLanguage === 'fr' ? 'fr' : 'en';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export function setAppLanguage(lang: Language): void {
  void i18n.changeLanguage(lang);
  writeStorage(LANGUAGE_STORAGE_KEY, lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLanguage;
}

export default i18n;
