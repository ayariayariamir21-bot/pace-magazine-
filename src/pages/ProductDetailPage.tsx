import {
  ArrowLeft,
  Bookmark,
  Check,
  ExternalLink,
  Minus,
  ShieldAlert,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import { getProductBySlug } from '@/services/content/productService';
import { getLocalizedText } from '@/utils/formatters';
import { usePageSeo } from '@/utils/seo';

interface ProductDetailPageProps {
  isProductBookmarked: (id: string) => boolean;
  onToggleProductBookmark: (id: string) => void;
}

export function ProductDetailPage({
  isProductBookmarked,
  onToggleProductBookmark,
}: ProductDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { language } = useLanguage();

  const product = getProductBySlug(slug);

  usePageSeo({
    title: product ? product.name : t('gearPage.notFoundTitle'),
    description: product
      ? getLocalizedText(product.description, language)
      : t('gearPage.notFoundText'),
    path: slug ? `/gear/${slug}` : '/gear',
    imageUrl: product?.imageUrl,
    type: 'product',
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          brand: { '@type': 'Brand', name: product.brand },
          description: getLocalizedText(product.description, language),
        }
      : undefined,
  });

  if (!product) {
    return (
      <div className="editorial-container py-24 text-center">
        <h1 className="font-[var(--font-display)] text-4xl font-black">
          {t('gearPage.notFoundTitle')}
        </h1>
        <p className="mt-3 text-sm text-[#777777]">{t('gearPage.notFoundText')}</p>
        <Link
          to="/gear"
          className="mt-6 inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#F36B32]"
        >
          {t('gearPage.backToGear')}
        </Link>
      </div>
    );
  }

  const saved = isProductBookmarked(product.id);

  return (
    <div className="py-12 lg:py-16">
      <div className="editorial-container max-w-5xl">
        <Link
          to="/gear"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] hover:text-[#F36B32]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('gearPage.backToGear')}</span>
        </Link>

        <div className="mt-8 grid gap-8 border border-[#deded9] bg-white lg:grid-cols-12">
          <div className="relative aspect-[4/3] bg-[#1a1a18] lg:col-span-6 lg:aspect-auto">
            <EditorialImage
              src={product.imageUrl}
              alt={getLocalizedText(product.imageAlt, language)}
              loading="eager"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap gap-2">
                <CategoryBadge variant="accent">
                  {t(`gearPage.categories.${product.category}`)}
                </CategoryBadge>
                {product.isDemo && (
                  <CategoryBadge variant="dark">
                    {t('gearPage.demoBadge')}
                  </CategoryBadge>
                )}
              </div>

              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#777777]">
                {product.brand}
              </p>
              <h1 className="mt-1 font-[var(--font-display)] text-3xl font-black tracking-[-0.03em] text-[#111111]">
                {product.name}
              </h1>
              <p className="mt-2 font-[var(--font-condensed)] text-2xl font-bold text-[#F36B32]">
                {product.priceIndicator}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#777777]">
                {getLocalizedText(product.description, language)}
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
                {t('gearPage.releaseLabel')}:{' '}
                <span className="text-[#777777]">
                  {getLocalizedText(product.releaseInfo, language)}
                </span>
              </p>

              {/* Specifications */}
              <div className="mt-6 border-t border-[#deded9] pt-5">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
                  {t('gearPage.specsTitle')}
                </h2>
                <dl className="mt-3 divide-y divide-[#deded9]">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 py-2.5 text-sm"
                    >
                      <dt className="text-[#777777]">
                        {getLocalizedText(spec.label, language)}
                      </dt>
                      <dd className="font-semibold text-[#111111]">
                        {getLocalizedText(spec.value, language)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={saved ? 'accent' : 'primary'}
                  size="lg"
                  className="flex-1"
                  onClick={() => onToggleProductBookmark(product.id)}
                >
                  <Bookmark
                    className={`h-4 w-4 ${saved ? 'fill-white' : ''}`}
                    aria-hidden="true"
                  />
                  {saved ? t('gearPage.savedProduct') : t('gearPage.saveProduct')}
                </Button>
                {product.manufacturerUrl && (
                  <a
                    href={product.manufacturerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#111111] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] hover:bg-[#111111] hover:text-white"
                  >
                    <span>{t('gearPage.manufacturerLink')}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="flex items-start gap-2.5 border-l-2 border-[#F36B32] bg-[#F3F3F0] p-3.5 text-xs leading-relaxed text-[#777777]">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B32]"
                  aria-hidden="true"
                />
                <span>{getLocalizedText(product.officialNote, language)}</span>
              </div>
            </div>
          </div>
        </div>

        {(product.pros?.length || product.cons?.length) && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {product.pros && product.pros.length > 0 && (
              <div className="border border-[#deded9] bg-white p-6">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#111111]">
                  {t('gearPage.prosTitle')}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#111111]">
                  {product.pros.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B32]"
                        aria-hidden="true"
                      />
                      <span>{getLocalizedText(item, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {product.cons && product.cons.length > 0 && (
              <div className="border border-[#deded9] bg-white p-6">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777777]">
                  {t('gearPage.consTitle')}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#777777]">
                  {product.cons.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Minus
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#777777]"
                        aria-hidden="true"
                      />
                      <span>{getLocalizedText(item, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailPage;
