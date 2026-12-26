import { ArrowUpRight, Bookmark, Check, Scale } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { GearProduct } from '@/types';
import { getLocalizedText } from '@/utils/formatters';

interface ProductCardProps {
  product: GearProduct;
  bookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  comparing?: boolean;
  compareDisabled?: boolean;
  onToggleCompare?: (id: string) => void;
}

export function ProductCard({
  product,
  bookmarked,
  onToggleBookmark,
  comparing = false,
  compareDisabled = false,
  onToggleCompare,
}: ProductCardProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <article
      className={`group flex h-full flex-col border bg-white transition-colors duration-200 ${
        comparing
          ? 'border-[#F36B32]'
          : 'border-[#deded9] hover:border-[#111111]'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1a18]">
        <Link
          to={`/gear/${product.slug}`}
          className="block h-full w-full"
          aria-label={product.name}
        >
          <EditorialImage
            src={product.imageUrl}
            alt={getLocalizedText(product.imageAlt, language)}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <CategoryBadge variant="dark">
            {t(`gearPage.categories.${product.category}`)}
          </CategoryBadge>
          {product.isDemo && (
            <CategoryBadge variant="light">{t('article.demoLabel')}</CategoryBadge>
          )}
        </div>
        <button
          type="button"
          onClick={() => onToggleBookmark(product.id)}
          aria-label={
            bookmarked ? t('gearPage.savedProduct') : t('gearPage.saveProduct')
          }
          aria-pressed={bookmarked}
          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center bg-white/95 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          <Bookmark
            className={`h-4 w-4 ${bookmarked ? 'fill-[#F36B32] text-[#F36B32]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.16em]">
          <span className="text-[#F36B32]">{product.brand}</span>
          <span className="text-[#777777]">{product.priceIndicator}</span>
        </div>

        <h3 className="mt-2 font-[var(--font-display)] text-lg font-extrabold leading-snug tracking-[-0.02em] text-[#111111]">
          <Link
            to={`/gear/${product.slug}`}
            className="transition-colors group-hover:text-[#F36B32]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#777777]">
          {getLocalizedText(product.description, language)}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#deded9] pt-3.5 text-xs">
          {onToggleCompare ? (
            <button
              type="button"
              disabled={!comparing && compareDisabled}
              onClick={() => onToggleCompare(product.id)}
              aria-pressed={comparing}
              className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                comparing
                  ? 'border-[#F36B32] bg-[#F36B32] text-white'
                  : 'border-[#deded9] text-[#111111] hover:border-[#111111]'
              }`}
            >
              {comparing ? (
                <Check className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Scale className="h-3 w-3" aria-hidden="true" />
              )}
              <span>
                {comparing ? t('gearPage.compare.selected') : t('gearPage.compare.add')}
              </span>
            </button>
          ) : (
            <span className="text-[11px] font-medium text-[#777777]">
              {getLocalizedText(product.releaseInfo, language)}
            </span>
          )}

          <Link
            to={`/gear/${product.slug}`}
            className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#F36B32]"
          >
            <span>{t('gearPage.viewProduct')}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
