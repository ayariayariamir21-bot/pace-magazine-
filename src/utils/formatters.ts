import type { Language, LocalizedText } from '@/types';

/**
 * Returns localized text in the requested language, falling back gracefully
 * to the original/available language when a translation is intentionally left blank.
 * Never invents placeholder translations.
 */
export function getLocalizedText(
  text: LocalizedText,
  lang: Language,
  fallbackLang?: Language,
): string {
  const primary = text[lang]?.trim();
  if (primary) {
    return primary;
  }
  const alternateLang: Language =
    fallbackLang ?? (lang === 'fr' ? 'en' : 'fr');
  const alternate = text[alternateLang]?.trim();
  if (alternate) {
    return alternate;
  }
  return text.en?.trim() || text.fr?.trim() || '';
}

export function formatEditorialDate(isoDate: string, lang: Language): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .toUpperCase();
}
