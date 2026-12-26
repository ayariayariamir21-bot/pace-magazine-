import { useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProductCard } from '@/components/magazine/ProductCard';
import { ProductComparePanel } from '@/components/magazine/ProductComparePanel';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  filterProducts,
  getAllProducts,
  getProductBrands,
  hasPriceData,
  type PriceBandFilter,
} from '@/services/content/productService';
import type { ProductCategorySlug } from '@/types';
import { usePageSeo } from '@/utils/seo';

const GEAR_FILTERS: Array<ProductCategorySlug | 'all'> = [
  'all',
  'shoes',
  'trail_shoes',
  'watches',
  'headphones',
  'apparel',
  'accessories',
  'recovery',
  'nutrition',
];

const MAX_COMPARE = 3;

interface GearPageProps {
  isProductBookmarked: (id: string) => boolean;
  onToggleProductBookmark: (id: string) => void;
}

export function GearPage({
  isProductBookmarked,
  onToggleProductBookmark,
}: GearPageProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    ProductCategorySlug | 'all'
  >('all');
  const [brand, setBrand] = useState('all');
  const [priceBand, setPriceBand] = useState<PriceBandFilter>('all');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  usePageSeo({
    title: t('gearPage.title'),
    description: t('gearPage.subtitle'),
    path: '/gear',
  });

  const brands = getProductBrands();
  const showPriceFilter = hasPriceData();

  const filteredProducts = filterProducts({
    query,
    category: activeCategory,
    brand,
    priceBand,
  });

  const comparedProducts = getAllProducts().filter((p) =>
    compareIds.includes(p.id),
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('all');
    setBrand('all');
    setPriceBand('all');
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="editorial-container">
        <SectionHeader
          as="h1"
          eyebrow={t('gearPage.eyebrow')}
          title={t('gearPage.title')}
          subtitle={t('gearPage.subtitle')}
        />

        {/* Category Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {GEAR_FILTERS.map((item) => {
            const active = activeCategory === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setActiveCategory(item)}
                className={`cursor-pointer border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#deded9] bg-white text-[#111111] hover:border-[#F36B32] hover:text-[#F36B32]'
                }`}
              >
                {item === 'all'
                  ? t('gearPage.allCategories')
                  : t(`gearPage.categories.${item}`)}
              </button>
            );
          })}
        </div>

        {/* Search & Brand Toolbar */}
        <div className="mt-6 grid gap-3 border border-[#deded9] bg-white p-4 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={t('gearPage.searchPlaceholder')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('gearPage.searchPlaceholder')}
              className="h-11 w-full border border-[#deded9] bg-[#F3F3F0] pl-10 pr-4 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div className={showPriceFilter ? 'md:col-span-3' : 'md:col-span-5'}>
            <label htmlFor="gear-brand" className="sr-only">
              {t('gearPage.filterBrand')}
            </label>
            <select
              id="gear-brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="h-11 w-full border border-[#deded9] bg-white px-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="all">{t('gearPage.allBrands')}</option>
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {showPriceFilter && (
            <div className="md:col-span-2">
              <label htmlFor="gear-price" className="sr-only">
                {t('gearPage.filterPrice')}
              </label>
              <select
                id="gear-price"
                value={priceBand}
                onChange={(e) => setPriceBand(e.target.value as PriceBandFilter)}
                className="h-11 w-full border border-[#deded9] bg-white px-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              >
                <option value="all">{t('gearPage.priceBands.all')}</option>
                <option value="under100">{t('gearPage.priceBands.under100')}</option>
                <option value="100to200">{t('gearPage.priceBands.100to200')}</option>
                <option value="over200">{t('gearPage.priceBands.over200')}</option>
              </select>
            </div>
          )}

          <div className="flex md:col-span-1">
            <Button
              variant="outline"
              onClick={resetFilters}
              aria-label={t('gearPage.resetFilters')}
              className="h-11 w-full"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <ProductComparePanel
          products={comparedProducts}
          onRemove={toggleCompare}
          onClear={() => setCompareIds([])}
        />

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#777777]">
          {t('gearPage.resultsCount', { count: filteredProducts.length })}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="mt-6 border border-dashed border-[#deded9] bg-white p-12 text-center text-sm text-[#777777]">
            {t('gearPage.emptyState')}
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                bookmarked={isProductBookmarked(product.id)}
                onToggleBookmark={onToggleProductBookmark}
                comparing={compareIds.includes(product.id)}
                compareDisabled={compareIds.length >= MAX_COMPARE}
                onToggleCompare={toggleCompare}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default GearPage;
