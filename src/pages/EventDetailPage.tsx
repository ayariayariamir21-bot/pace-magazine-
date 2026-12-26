import {
  ArrowLeft,
  Bookmark,
  Calendar,
  ExternalLink,
  MapPin,
  Mountain,
  ShieldAlert,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import { getEventBySlug } from '@/services/content/eventService';
import { formatEditorialDate, getLocalizedText } from '@/utils/formatters';
import { usePageSeo } from '@/utils/seo';

interface EventDetailPageProps {
  isEventBookmarked?: (id: string) => boolean;
  onToggleEventBookmark?: (id: string) => void;
}

export function EventDetailPage({
  isEventBookmarked,
  onToggleEventBookmark,
}: EventDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { language } = useLanguage();

  const event = getEventBySlug(slug);

  usePageSeo({
    title: event ? event.name : t('eventsPage.notFoundTitle'),
    description: event
      ? getLocalizedText(event.description, language)
      : t('eventsPage.notFoundText'),
    path: slug ? `/events/${slug}` : '/events',
    imageUrl: event?.imageUrl,
    jsonLd: event
      ? {
          '@context': 'https://schema.org',
          '@type': 'SportsEvent',
          name: event.name,
          startDate: event.date,
          location: {
            '@type': 'Place',
            name: `${getLocalizedText(event.city, language)}, ${getLocalizedText(event.country, language)}`,
          },
          description: getLocalizedText(event.description, language),
        }
      : undefined,
  });

  if (!event) {
    return (
      <div className="editorial-container py-24 text-center">
        <h1 className="font-[var(--font-display)] text-4xl font-black">
          {t('eventsPage.notFoundTitle')}
        </h1>
        <p className="mt-3 text-sm text-[#777777]">
          {t('eventsPage.notFoundText')}
        </p>
        <Link
          to="/events"
          className="mt-6 inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#F36B32]"
        >
          {t('eventsPage.backToEvents')}
        </Link>
      </div>
    );
  }

  const saved = isEventBookmarked ? isEventBookmarked(event.id) : false;

  return (
    <div className="bg-[#111111] py-12 text-white lg:py-16">
      <div className="editorial-container max-w-5xl">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F36B32] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('eventsPage.backToEvents')}</span>
        </Link>

        <div className="mt-8 overflow-hidden border border-white/15 bg-[#181816]">
          <div className="relative aspect-[16/8] w-full bg-[#222220]">
            <EditorialImage
              src={event.imageUrl}
              alt={getLocalizedText(event.imageAlt, language)}
              loading="eager"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#181816] via-[#181816]/30 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
              <CategoryBadge variant="accent">
                {getLocalizedText(event.monthLabel, language)}
              </CategoryBadge>
              <CategoryBadge variant="light">
                {t(`eventsPage.disciplines.${event.discipline}`)}
              </CategoryBadge>
              <CategoryBadge variant="light">
                {t(`sections.events.status.${event.status}`)}
              </CategoryBadge>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
                  {getLocalizedText(event.series, language)}
                </p>
                <h1 className="mt-2 font-[var(--font-display)] text-3xl font-black tracking-[-0.03em] sm:text-5xl">
                  {event.name}
                </h1>
                <p className="mt-3 flex items-center gap-2 text-sm text-white/75">
                  <MapPin className="h-4 w-4 text-[#F36B32]" aria-hidden="true" />
                  {getLocalizedText(event.city, language)},{' '}
                  {getLocalizedText(event.country, language)}
                </p>
              </div>

              {onToggleEventBookmark && (
                <Button
                  variant={saved ? 'accent' : 'outline'}
                  onClick={() => onToggleEventBookmark(event.id)}
                  className={
                    saved
                      ? ''
                      : 'border-white/30 text-white hover:border-[#F36B32] hover:bg-[#F36B32]'
                  }
                >
                  <Bookmark
                    className={`h-4 w-4 ${saved ? 'fill-white' : ''}`}
                    aria-hidden="true"
                  />
                  {saved ? t('eventsPage.savedEvent') : t('eventsPage.saveEvent')}
                </Button>
              )}
            </div>

            <div className="mt-8 grid gap-6 border-y border-white/15 py-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                  {t('eventsPage.filterMonth')}
                </span>
                <p className="mt-1 inline-flex items-center gap-1.5 font-bold tabular-nums">
                  <Calendar className="h-4 w-4 text-[#F36B32]" aria-hidden="true" />
                  {formatEditorialDate(event.date, language)}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                  {t('sections.events.distance')}
                </span>
                <p className="mt-1 font-bold tabular-nums">
                  {getLocalizedText(event.distance, language)}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                  {t('sections.events.elevation')}
                </span>
                <p className="mt-1 inline-flex items-center gap-1.5 font-bold tabular-nums">
                  <Mountain className="h-4 w-4 text-[#F36B32]" aria-hidden="true" />
                  {event.elevation}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                  {t('eventsPage.raceType')}
                </span>
                <p className="mt-1 font-bold">
                  {getLocalizedText(event.raceType, language)}
                </p>
              </div>
            </div>

            <p className="mt-8 max-w-3xl text-base leading-relaxed text-white/80">
              {getLocalizedText(event.description, language)}
            </p>

            {(event.officialUrl || event.registrationUrl) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {event.officialUrl && (
                  <a
                    href={event.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-[#F36B32] hover:bg-[#F36B32]"
                  >
                    <span>{t('eventsPage.officialWebsite')}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {event.registrationUrl && (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#F36B32] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#d9551e]"
                  >
                    <span>{t('eventsPage.registerLink')}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <div className="mt-8 flex items-start gap-3 border-l-2 border-[#F36B32] bg-white/5 p-5 text-xs leading-relaxed text-white/75">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B32]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold uppercase tracking-[0.16em] text-white">
                  {t('eventsPage.officialNoteTitle')}
                </p>
                <p className="mt-1">
                  {getLocalizedText(event.officialWebsiteNote, language)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetailPage;
