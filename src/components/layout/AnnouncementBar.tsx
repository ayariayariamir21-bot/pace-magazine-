import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function AnnouncementBar() {
  const { t } = useTranslation();

  return (
    <div className="bg-[#111111] text-white">
      <div className="editorial-container flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 text-[11px]">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="shrink-0 bg-[#F36B32] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-white">
            {t('announcement.badge')}
          </span>
          <p className="truncate text-white/85">{t('announcement.message')}</p>
        </div>
        <Link
          to="/news"
          className="hidden shrink-0 items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[#F36B32] transition-colors hover:text-white sm:inline-flex"
        >
          <span>{t('announcement.cta')}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
