import type { LocalizedText } from '@/types/common';

export type DistanceFilter = 'all' | '10k' | 'half' | 'marathon' | 'ultra';

export type EventDiscipline = 'road' | 'trail' | 'ultra';

export interface MarathonEvent {
  id: string;
  slug: string;
  name: string;
  city: LocalizedText;
  country: LocalizedText;
  countryCode: string;
  date: string;
  monthKey: string;
  monthLabel: LocalizedText;
  distance: LocalizedText;
  distanceCategory: Exclude<DistanceFilter, 'all'>;
  discipline: EventDiscipline;
  raceType: LocalizedText;
  elevation: string;
  series: LocalizedText;
  status: 'open' | 'upcoming' | 'lottery';
  description: LocalizedText;
  officialWebsiteNote: LocalizedText;
  officialUrl?: string;
  registrationUrl?: string;
  sourceName?: string;
  imageUrl: string;
  imageAlt: LocalizedText;
  isDemo: boolean;
}
