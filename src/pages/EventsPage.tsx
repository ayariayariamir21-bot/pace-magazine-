import { useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EventCard } from '@/components/magazine/EventCard';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useLanguage } from '@/hooks/useLanguage';
import {
  filterEvents,
  getEventFilterOptions,
} from '@/services/content/eventService';
import type { DistanceFilter, EventDiscipline } from '@/types';
import { usePageSeo } from '@/utils/seo';

const DISTANCE_OPTIONS: DistanceFilter[] = [
  'all',
  '10k',
  'half',
  'marathon',
  'ultra',
];

const DISCIPLINE_OPTIONS: Array<EventDiscipline | 'all'> = [
  'all',
  'road',
  'trail',
  'ultra',
];

interface EventsPageProps {
  isEventBookmarked?: (id: string) => boolean;
  onToggleEventBookmark?: (id: string) => void;
}

export function EventsPage({
  isEventBookmarked,
  onToggleEventBookmark,
}: EventsPageProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const [query, setQuery] = useState('');
  const [distance, setDistance] = useState<DistanceFilter>('all');
  const [discipline, setDiscipline] = useState<EventDiscipline | 'all'>('all');
  const [country, setCountry] = useState('all');
  const [month, setMonth] = useState('all');

  usePageSeo({
    title: t('eventsPage.title'),
    description: t('eventsPage.subtitle'),
    path: '/events',
  });

  const { countries, months } = getEventFilterOptions(language);

  const filteredEvents = filterEvents({
    query,
    distance,
    discipline,
    country,
    month,
  });

  const resetFilters = () => {
    setQuery('');
    setDistance('all');
    setDiscipline('all');
    setCountry('all');
    setMonth('all');
  };

  return (
    <div className="bg-[#111111] py-12 text-white lg:py-16">
      <div className="editorial-container">
        <SectionHeader
          dark
          as="h1"
          eyebrow={t('eventsPage.eyebrow')}
          title={t('eventsPage.title')}
          subtitle={t('eventsPage.subtitle')}
        />

        {/* Discipline Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {DISCIPLINE_OPTIONS.map((item) => {
            const active = discipline === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setDiscipline(item)}
                className={`cursor-pointer border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-[#F36B32] bg-[#F36B32] text-white'
                    : 'border-white/20 bg-transparent text-white/80 hover:border-white hover:text-white'
                }`}
              >
                {t(`eventsPage.disciplines.${item}`)}
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="mt-6 grid gap-4 border border-white/15 bg-[#181816] p-5 md:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={t('eventsPage.searchPlaceholder')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('eventsPage.searchPlaceholder')}
              className="h-11 w-full border border-white/20 bg-white/5 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[#F36B32] focus:outline-none"
            />
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="events-distance" className="sr-only">
              {t('eventsPage.filterDistance')}
            </label>
            <select
              id="events-distance"
              value={distance}
              onChange={(e) => setDistance(e.target.value as DistanceFilter)}
              className="h-11 w-full border border-white/20 bg-[#111111] px-3 text-sm text-white focus:border-[#F36B32] focus:outline-none"
            >
              {DISTANCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {t(`eventsPage.distances.${opt}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="events-country" className="sr-only">
              {t('eventsPage.filterCountry')}
            </label>
            <select
              id="events-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="h-11 w-full border border-white/20 bg-[#111111] px-3 text-sm text-white focus:border-[#F36B32] focus:outline-none"
            >
              <option value="all">
                {t('eventsPage.filterCountry')}: {t('eventsPage.allOption')}
              </option>
              {countries.map(([code, label]) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="events-month" className="sr-only">
              {t('eventsPage.filterMonth')}
            </label>
            <select
              id="events-month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="h-11 w-full border border-white/20 bg-[#111111] px-3 text-sm text-white focus:border-[#F36B32] focus:outline-none"
            >
              <option value="all">
                {t('eventsPage.filterMonth')}: {t('eventsPage.allOption')}
              </option>
              {months.map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex lg:col-span-1">
            <Button
              variant="outline"
              onClick={resetFilters}
              aria-label={t('eventsPage.resetFilters')}
              className="h-11 w-full border-white/25 text-white hover:border-[#F36B32] hover:bg-[#F36B32]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
          {t('eventsPage.resultsCount', { count: filteredEvents.length })}
        </p>

        {filteredEvents.length === 0 ? (
          <div className="mt-8 border border-dashed border-white/20 bg-[#181816] p-12 text-center text-sm text-white/65">
            {t('eventsPage.emptyState')}
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredEvents.map((evt) => (
              <EventCard
                key={evt.id}
                event={evt}
                bookmarked={isEventBookmarked ? isEventBookmarked(evt.id) : false}
                onToggleBookmark={onToggleEventBookmark}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EventsPage;
