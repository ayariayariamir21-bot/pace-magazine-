import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { usePageSeo } from '@/utils/seo';

export function NotFoundPage() {
  const { t } = useTranslation();

  usePageSeo({
    title: `${t('notFound.code')} — ${t('notFound.title')}`,
    description: t('notFound.subtitle'),
  });

  return (
    <div className="editorial-container py-24 text-center lg:py-32">
      <p className="font-[var(--font-condensed)] text-7xl font-black tracking-[0.1em] text-[#F36B32] sm:text-8xl">
        {t('notFound.code')}
      </p>
      <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#777777]">
        {t('notFound.eyebrow')}
      </p>
      <h1 className="mt-4 font-[var(--font-display)] text-3xl font-black tracking-[-0.03em] text-[#111111] sm:text-5xl">
        {t('notFound.title')}
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm text-[#777777]">
        {t('notFound.subtitle')}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#F36B32]"
        >
          <span>{t('notFound.homeCta')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 border border-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          {t('notFound.newsCta')}
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
