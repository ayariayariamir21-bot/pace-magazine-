import { ArrowUpRight, Bookmark, MapPin, Mountain } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { MarathonEvent } from '@/types';
import { getLocalizedText } from '@/utils/formatters';

interface EventCardProps {
  event: MarathonEvent;
  bookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

export function EventCard({
  event,
  bookmarked = false,
  onToggleBookmark,
}: EventCardProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const statusVariant =
    event.status === 'open'
      ? 'accent'
      : event.status === 'lottery'
        ? 'light'
        : 'outline';

  const showElevation =
    event.discipline === 'trail' || event.discipline === 'ultra';

  return (
    <article className="group flex h-full flex-col border border-white/15 bg-[#181816] text-white transition-colors duration-200 hover:border-[#F36B32]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#222220]">
        <Link
          to={`/events/${event.slug}`}
          className="block h-full w-full"
          aria-label={event.name}
        >
          <EditorialImage
            src={event.imageUrl}
            alt={getLocalizedText(event.imageAlt, language)}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181816]/85 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <CategoryBadge variant="dark" className="border border-white/20">
            {getLocalizedText(event.monthLabel, language)}
          </CategoryBadge>
          <CategoryBadge variant="light">
            {t(`eventsPage.disciplines.${event.discipline}`)}
          </CategoryBadge>
        </div>
        {onToggleBookmark && (
          <button
            type="button"
            onClick={() => onToggleBookmark(event.id)}
            aria-label={
              bookmarked ? t('eventsPage.savedEvent') : t('eventsPage.saveEvent')
            }
            aria-pressed={bookmarked}
            className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center bg-white/95 text-[#111111] transition-colors hover:bg-[#F36B32] hover:text-white"
          >
            <Bookmark
              className={`h-4 w-4 ${bookmarked ? 'fill-[#F36B32] text-[#F36B32]' : ''}`}
              aria-hidden="true"
            />
          </button>
        )}
        <div className="absolute bottom-3 left-3">
          <CategoryBadge
            variant={statusVariant}
            className={
              event.status === 'upcoming' ? 'border-white/35 text-white' : ''
            }
          >
            {t(`sections.events.status.${event.status}`)}
          </CategoryBadge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
          {getLocalizedText(event.series, language)}
        </p>
        <h3 className="mt-1.5 font-[var(--font-display)] text-xl font-extrabold leading-tight tracking-[-0.02em]">
          <Link
            to={`/events/${event.slug}`}
            className="transition-colors group-hover:text-[#F36B32]"
          >
            {event.name}
          </Link>
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-white/65">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F36B32]" aria-hidden="true" />
          <span>
            {getLocalizedText(event.city, language)},{' '}
            {getLocalizedText(event.country, language)}
          </span>
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-white/45">
              {t('sections.events.distance')}
            </span>
            <span className="mt-0.5 block font-bold tabular-nums text-white">
              {getLocalizedText(event.distance, language)}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-white/45">
              {showElevation
                ? t('sections.events.elevation')
                : t('eventsPage.raceType')}
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 font-bold tabular-nums text-white">
              {showElevation ? (
                <>
                  <Mountain className="h-3 w-3 text-[#F36B32]" aria-hidden="true" />
                  {event.elevation}
                </>
              ) : (
                getLocalizedText(event.raceType, language)
              )}
            </span>
          </div>
        </div>

        <Link
          to={`/events/${event.slug}`}
          className="mt-5 inline-flex items-center justify-between border border-white/20 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#F36B32] hover:bg-[#F36B32]"
        >
          <span>{t('sections.events.viewDetails')}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
