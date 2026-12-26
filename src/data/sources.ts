import type { ArticleSource } from '@/types';

/**
 * Documented international running news sources registry.
 * Only RSS URLs verified live via HTTP 200 are marked `available` and `enabled`.
 * Sources without a native standalone RSS feed are kept documented with `rssUrl: null`.
 */
export const ARTICLE_SOURCES: ArticleSource[] = [
  {
    id: 'irunfar',
    name: 'iRunFar',
    officialUrl: 'https://www.irunfar.com',
    rssUrl: 'https://www.irunfar.com/feed',
    categories: ['trail', 'news'],
    language: 'en',
    updateFrequency: 'Daily',
    termsNote: {
      en: 'Headline, short excerpt, and link-back attribution only. Full article copyright belongs to iRunFar.',
      fr: 'Titre, extrait court et lien retour uniquement. Les droits complets appartiennent à iRunFar.',
    },
    availability: 'available',
    enabled: true,
    allowImages: false,
  },
  {
    id: 'dcrainmaker',
    name: 'DC Rainmaker',
    officialUrl: 'https://www.dcrainmaker.com',
    rssUrl: 'https://www.dcrainmaker.com/feed',
    categories: ['technology', 'gear'],
    language: 'en',
    updateFrequency: 'Multiple times weekly',
    termsNote: {
      en: 'Headline, short summary, and external attribution only. Do not mirror full reviews or photos.',
      fr: 'Titre, court résumé et attribution externe uniquement. Ne pas dupliquer les tests ni photos.',
    },
    availability: 'available',
    enabled: true,
    allowImages: false,
  },
  {
    id: 'athletics-weekly',
    name: 'Athletics Weekly',
    officialUrl: 'https://athleticsweekly.com',
    rssUrl: 'https://athleticsweekly.com/feed',
    categories: ['news', 'marathons'],
    language: 'en',
    updateFrequency: 'Daily',
    termsNote: {
      en: 'Short excerpt and source link only. Rights reserved to Athletics Weekly.',
      fr: 'Extrait court et lien vers la source uniquement. Droits réservés à Athletics Weekly.',
    },
    availability: 'available',
    enabled: true,
    allowImages: false,
  },
  {
    id: 'distances-plus',
    name: 'Distances+',
    officialUrl: 'https://distances.plus',
    rssUrl: 'https://distances.plus/feed/',
    categories: ['trail', 'news'],
    language: 'fr',
    updateFrequency: 'Weekly',
    termsNote: {
      en: 'French-language trail media. Short summary and link-back only.',
      fr: 'Média trail francophone. Résumé court et lien retour vers la source uniquement.',
    },
    availability: 'available',
    enabled: true,
    allowImages: false,
  },
  {
    id: 'believe-in-the-run',
    name: 'Believe in the Run',
    officialUrl: 'https://believeintherun.com',
    rssUrl: 'https://believeintherun.com/feed/',
    categories: ['gear', 'news'],
    language: 'en',
    updateFrequency: 'Multiple times weekly',
    termsNote: {
      en: 'Short excerpt and attribution link only. No full review copying.',
      fr: 'Extrait court et lien d’attribution uniquement. Aucune copie intégrale.',
    },
    availability: 'available',
    enabled: true,
    allowImages: false,
  },
  {
    id: 'canadian-running',
    name: 'Canadian Running Magazine',
    officialUrl: 'https://runningmagazine.ca',
    rssUrl: 'https://runningmagazine.ca/feed/',
    categories: ['news', 'marathons', 'training'],
    language: 'en',
    updateFrequency: 'Daily',
    termsNote: {
      en: 'Short excerpt and original article link only.',
      fr: 'Extrait court et lien vers l’article original uniquement.',
    },
    availability: 'available',
    enabled: true,
    allowImages: false,
  },
  {
    id: 'world-athletics',
    name: 'World Athletics',
    officialUrl: 'https://worldathletics.org',
    rssUrl: null,
    categories: ['news', 'marathons'],
    language: 'en',
    updateFrequency: 'Unknown (no native RSS)',
    termsNote: {
      en: 'No active standalone native XML RSS feed identified on worldathletics.org; URL intentionally omitted.',
      fr: 'Aucun flux RSS XML natif autonome identifié sur worldathletics.org ; URL volontairement omise.',
    },
    availability: 'unavailable',
    enabled: false,
    allowImages: false,
  },
  {
    id: 'running-usa',
    name: 'Running USA',
    officialUrl: 'https://www.runningusa.org',
    rssUrl: null,
    categories: ['news', 'marathons'],
    language: 'en',
    updateFrequency: 'Unknown (no native RSS)',
    termsNote: {
      en: 'No active standalone native RSS feed identified; URL intentionally omitted.',
      fr: 'Aucun flux RSS natif autonome identifié ; URL volontairement omise.',
    },
    availability: 'unavailable',
    enabled: false,
    allowImages: false,
  },
];

export const SOURCE_BY_ID = new Map(
  ARTICLE_SOURCES.map((source) => [source.id, source]),
);
