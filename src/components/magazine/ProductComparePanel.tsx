import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/hooks/useLanguage';
import type { GearProduct } from '@/types';
import { getLocalizedText } from '@/utils/formatters';

interface ProductComparePanelProps {
  products: GearProduct[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function ProductComparePanel({
  products,
  onRemove,
  onClear,
}: ProductComparePanelProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  if (products.length === 0) {
    return null;
  }

  // Collect union of specification labels across selected products
  const specKeys: string[] = [];
  products.forEach((product) => {
    product.specs.forEach((spec) => {
      const label = getLocalizedText(spec.label, language);
      if (!specKeys.includes(label)) {
        specKeys.push(label);
      }
    });
  });

  return (
    <section
      aria-label={t('gearPage.compare.title')}
      className="mt-10 border border-[#111111] bg-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#deded9] bg-[#111111] px-5 py-4 text-white">
        <div>
          <h2 className="font-[var(--font-display)] text-lg font-extrabold uppercase tracking-[0.04em]">
            {t('gearPage.compare.title')} ({products.length}/3)
          </h2>
          <p className="text-xs text-white/65">{t('gearPage.compare.subtitle')}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
          className="border-white/30 text-white hover:border-[#F36B32] hover:bg-[#F36B32]"
        >
          {t('gearPage.compare.clear')}
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#deded9] bg-[#F3F3F0]">
              <th className="w-40 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#777777]">
                {t('gearPage.compare.specLabel')}
              </th>
              {products.map((product) => (
                <th key={product.id} className="px-4 py-3 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/gear/${product.slug}`}
                      className="font-[var(--font-display)] text-sm font-extrabold text-[#111111] hover:text-[#F36B32]"
                    >
                      {product.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`${t('bookmarks.remove')} ${product.name}`}
                      className="shrink-0 cursor-pointer text-[#777777] hover:text-red-600"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#deded9]">
            <tr>
              <th className="px-4 py-2.5 text-xs font-semibold text-[#777777]">
                {t('gearPage.compare.brandLabel')}
              </th>
              {products.map((product) => (
                <td key={product.id} className="px-4 py-2.5 font-medium">
                  {product.brand}
                </td>
              ))}
            </tr>
            <tr>
              <th className="px-4 py-2.5 text-xs font-semibold text-[#777777]">
                {t('gearPage.compare.categoryLabel')}
              </th>
              {products.map((product) => (
                <td key={product.id} className="px-4 py-2.5">
                  {t(`gearPage.categories.${product.category}`)}
                </td>
              ))}
            </tr>
            <tr>
              <th className="px-4 py-2.5 text-xs font-semibold text-[#777777]">
                {t('gearPage.compare.priceLabel')}
              </th>
              {products.map((product) => (
                <td
                  key={product.id}
                  className="px-4 py-2.5 font-semibold text-[#F36B32]"
                >
                  {product.priceIndicator}
                </td>
              ))}
            </tr>
            {specKeys.map((specKey) => (
              <tr key={specKey}>
                <th className="px-4 py-2.5 text-xs font-semibold text-[#777777]">
                  {specKey}
                </th>
                {products.map((product) => {
                  const found = product.specs.find(
                    (s) => getLocalizedText(s.label, language) === specKey,
                  );
                  return (
                    <td key={product.id} className="px-4 py-2.5 text-[#111111]">
                      {found ? getLocalizedText(found.value, language) : '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
