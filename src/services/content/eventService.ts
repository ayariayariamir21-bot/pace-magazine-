import { getRepositoryEvents } from '@/services/content/contentRepository';
import type {
  DistanceFilter,
  EventDiscipline,
  Language,
  MarathonEvent,
} from '@/types';
import { getLocalizedText } from '@/utils/formatters';

export interface EventFilterOptions {
  query?: string;
  distance?: DistanceFilter;
  discipline?: EventDiscipline | 'all';
  country?: string;
  month?: string;
}

export function getAllEvents(): MarathonEvent[] {
  return getRepositoryEvents();
}

export function getEventBySlug(slug: string | undefined): MarathonEvent | undefined {
  if (!slug) return undefined;
  return getRepositoryEvents().find((evt) => evt.slug === slug);
}

export function getEventFilterOptions(language: Language): {
  countries: Array<[string, string]>;
  months: Array<[string, string]>;
} {
  const countryMap = new Map<string, string>();
  const monthMap = new Map<string, string>();

  getRepositoryEvents().forEach((evt) => {
    countryMap.set(evt.countryCode, getLocalizedText(evt.country, language));
    monthMap.set(evt.monthKey, getLocalizedText(evt.monthLabel, language));
  });

  return {
    countries: Array.from(countryMap.entries()).sort((a, b) =>
      a[1].localeCompare(b[1]),
    ),
    months: Array.from(monthMap.entries()).sort((a, b) =>
      a[0].localeCompare(b[0]),
    ),
  };
}

export function filterEvents(options: EventFilterOptions): MarathonEvent[] {
  const {
    query = '',
    distance = 'all',
    discipline = 'all',
    country = 'all',
    month = 'all',
  } = options;
  const normalized = query.trim().toLowerCase();

  return getRepositoryEvents()
    .filter((evt) => {
      if (distance !== 'all' && evt.distanceCategory !== distance) return false;
      if (discipline !== 'all' && evt.discipline !== discipline) return false;
      if (country !== 'all' && evt.countryCode !== country) return false;
      if (month !== 'all' && evt.monthKey !== month) return false;
      if (!normalized) return true;
      return `${evt.name} ${evt.city.en} ${evt.city.fr} ${evt.country.en} ${evt.country.fr} ${evt.series.en} ${evt.series.fr} ${evt.raceType.en} ${evt.raceType.fr}`
        .toLowerCase()
        .includes(normalized);
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
