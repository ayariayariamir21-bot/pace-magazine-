import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { CategoryInfo } from '@/types/magazine';
import { getLocalizedText } from '@/utils/formatters';

interface CategoryCardProps {
  category: CategoryInfo;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-[#deded9] bg-white text-left transition-colors duration-200 hover:border-[#111111]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1a1a18]">
        <EditorialImage
          src={category.imageUrl}
          alt={getLocalizedText(category.imageAlt, language)}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-[#111111]/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-3 top-3 bg-[#111111] px-2 py-0.5 font-[var(--font-condensed)] text-sm font-bold tracking-[0.14em] text-[#F36B32]">
          {category.accentLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-[var(--font-display)] text-xl font-extrabold uppercase tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#F36B32]">
            {t(`nav.${category.slug}`)}
          </h3>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#777777]">
            {t('sections.categories.articlesCount', {
              count: category.articleCount,
            })}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#777777]">
          {t(`sections.categories.descriptions.${category.slug}`)}
        </p>

        <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111] transition-colors group-hover:text-[#F36B32]">
          <span>{t('sections.categories.explore')}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
