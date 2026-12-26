import { ArrowUpRight, Bookmark, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { Article } from '@/types/magazine';
import { formatEditorialDate, getLocalizedText } from '@/utils/formatters';

interface ArticleCardProps {
  article: Article;
  bookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export function ArticleCard({
  article,
  bookmarked,
  onToggleBookmark,
}: ArticleCardProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <article className="group flex h-full flex-col border border-[#deded9] bg-white transition-colors duration-200 hover:border-[#111111]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1a18]">
        <Link
          to={`/article/${article.slug}`}
          className="block h-full w-full"
          aria-label={getLocalizedText(article.title, language)}
        >
          <EditorialImage
            src={article.imageUrl}
            alt={getLocalizedText(article.imageAlt, language)}
            label={article.isDemo ? 'PACE' : article.sourceName.slice(0, 12)}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <CategoryBadge variant="dark">{t(`nav.${article.category}`)}</CategoryBadge>
          <CategoryBadge
            variant={
              article.status === 'verified'
                ? 'accent'
                : article.status === 'imported'
                  ? 'light'
                  : 'light'
            }
          >
            {t(`article.status.${article.status}`)}
          </CategoryBadge>
        </div>
        <button
          type="button"
          onClick={() => onToggleBookmark(article.id)}
          aria-label={bookmarked ? t('article.saved') : t('article.save')}
          aria-pressed={bookmarked}
          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center bg-white/95 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          <Bookmark
            className={`h-4 w-4 ${bookmarked ? 'fill-[#F36B32] text-[#F36B32]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
          <span className="tabular-nums">
            {formatEditorialDate(article.publishedAt, language)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 text-[#F36B32]" aria-hidden="true" />
            {t('article.readingTime', { count: article.readingTimeMinutes })}
          </span>
        </div>

        <h3 className="font-[var(--font-display)] text-xl font-extrabold leading-[1.18] tracking-[-0.02em] text-[#111111]">
          <Link
            to={`/article/${article.slug}`}
            className="transition-colors group-hover:text-[#F36B32]"
          >
            {getLocalizedText(article.title, language)}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[#777777]">
          {getLocalizedText(article.excerpt, language)}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#deded9] pt-4 text-xs">
          <span className="truncate font-medium text-[#111111]">
            {article.isDemo
              ? `${t('article.by')} ${article.author}`
              : `${t('article.sourceLabel')}: ${article.sourceName}`}
          </span>
          <Link
            to={`/article/${article.slug}`}
            className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#F36B32]"
          >
            <span>{t('article.readMore')}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
