import { useMemo } from 'react';
import { Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { ArticleCard } from '@/components/magazine/ArticleCard';
import { EventCard } from '@/components/magazine/EventCard';
import { ProductCard } from '@/components/magazine/ProductCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { searchAll } from '@/services/content/searchService';
import { usePageSeo } from '@/utils/seo';

interface SearchPageProps {
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
  isProductBookmarked: (id: string) => boolean;
  onToggleProductBookmark: (id: string) => void;
}

export function SearchPage({
  isBookmarked,
  onToggleBookmark,
  isProductBookmarked,
  onToggleProductBookmark,
}: SearchPageProps) {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  usePageSeo({
    title: t('search.title'),
    description: t('search.subtitle'),
    path: '/search',
    noIndex: true,
  });

  const results = useMemo(() => searchAll(query), [query]);
  const matchingArticles = results.articles;
  const matchingEvents = results.events;
  const matchingProducts = results.products;
  const totalResults = results.total;

  return (
    <div className="py-12 lg:py-16">
      <div className="editorial-container">
        <SectionHeader
          as="h1"
          eyebrow={t('search.eyebrow')}
          title={t('search.title')}
          subtitle={t('search.subtitle')}
        />

        <div className="relative mt-8 max-w-2xl">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#F36B32]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label={t('search.placeholder')}
            value={query}
            onChange={(e) => {
              const value = e.target.value;
              setSearchParams(value ? { q: value } : {});
            }}
            placeholder={t('search.placeholder')}
            className="h-14 w-full border border-[#111111] bg-white pl-12 pr-4 text-base text-[#111111] placeholder:text-[#777777] focus:border-[#F36B32] focus:outline-none"
          />
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#777777]">
          {t('search.resultsCount', { count: totalResults })}
        </p>

        {totalResults === 0 ? (
          <div className="mt-10 border border-dashed border-[#deded9] bg-white p-12 text-center">
            <p className="text-sm text-[#777777]">
              {t('search.noResults', { query })}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#F36B32]">
              {t('search.suggestions')}
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-14">
            {matchingArticles.length > 0 && (
              <section>
                <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B32]">
                  {t('search.articlesGroup')} ({matchingArticles.length})
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {matchingArticles.map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      bookmarked={isBookmarked(article.id)}
                      onToggleBookmark={onToggleBookmark}
                    />
                  ))}
                </div>
              </section>
            )}

            {matchingEvents.length > 0 && (
              <section className="bg-[#111111] p-6 text-white sm:p-8">
                <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B32]">
                  {t('search.eventsGroup')} ({matchingEvents.length})
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {matchingEvents.map((evt) => (
                    <EventCard key={evt.id} event={evt} />
                  ))}
                </div>
              </section>
            )}

            {matchingProducts.length > 0 && (
              <section>
                <h2 className="mb-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B32]">
                  {t('search.productsGroup')} ({matchingProducts.length})
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {matchingProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      bookmarked={isProductBookmarked(product.id)}
                      onToggleBookmark={onToggleProductBookmark}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchPage;
