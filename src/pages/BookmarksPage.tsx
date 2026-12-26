import { useMemo, useState } from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ArticleCard } from '@/components/magazine/ArticleCard';
import { EventCard } from '@/components/magazine/EventCard';
import { ProductCard } from '@/components/magazine/ProductCard';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  getRepositoryArticles,
  getRepositoryEvents,
  getRepositoryProducts,
} from '@/services/content/contentRepository';
import { usePageSeo } from '@/utils/seo';

interface BookmarksPageProps {
  savedIds: string[];
  savedProductIds: string[];
  savedEventIds: string[];
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
  isProductBookmarked: (id: string) => boolean;
  onToggleProductBookmark: (id: string) => void;
  isEventBookmarked: (id: string) => boolean;
  onToggleEventBookmark: (id: string) => void;
  onClearArticles: () => void;
  onClearProducts: () => void;
  onClearEvents: () => void;
}

export function BookmarksPage({
  savedIds,
  savedProductIds,
  savedEventIds,
  isBookmarked,
  onToggleBookmark,
  isProductBookmarked,
  onToggleProductBookmark,
  isEventBookmarked,
  onToggleEventBookmark,
  onClearArticles,
  onClearProducts,
  onClearEvents,
}: BookmarksPageProps) {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'articles' | 'products' | 'events'>('articles');

  usePageSeo({
    title: t('bookmarks.title'),
    description: t('bookmarks.subtitle'),
    path: '/bookmarks',
    noIndex: true,
  });

  const savedArticles = useMemo(
    () => getRepositoryArticles().filter((a) => savedIds.includes(a.id)),
    [savedIds],
  );

  const savedProducts = useMemo(
    () => getRepositoryProducts().filter((p) => savedProductIds.includes(p.id)),
    [savedProductIds],
  );

  const savedEvents = useMemo(
    () => getRepositoryEvents().filter((e) => savedEventIds.includes(e.id)),
    [savedEventIds],
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="editorial-container">
        <SectionHeader
          as="h1"
          eyebrow={t('bookmarks.eyebrow')}
          title={t('bookmarks.title')}
          subtitle={t('bookmarks.subtitle')}
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#deded9] pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('articles')}
              className={`cursor-pointer border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] ${
                tab === 'articles'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#deded9] bg-white text-[#111111]'
              }`}
            >
              {t('bookmarks.articlesTab', { count: savedArticles.length })}
            </button>
            <button
              type="button"
              onClick={() => setTab('products')}
              className={`cursor-pointer border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] ${
                tab === 'products'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#deded9] bg-white text-[#111111]'
              }`}
            >
              {t('bookmarks.productsTab', { count: savedProducts.length })}
            </button>
            <button
              type="button"
              onClick={() => setTab('events')}
              className={`cursor-pointer border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] ${
                tab === 'events'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#deded9] bg-white text-[#111111]'
              }`}
            >
              {t('bookmarks.eventsTab', { count: savedEvents.length })}
            </button>
          </div>

          {tab === 'articles' && savedArticles.length > 0 && (
            <Button variant="outline" size="sm" onClick={onClearArticles}>
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('bookmarks.clearArticles')}
            </Button>
          )}
          {tab === 'products' && savedProducts.length > 0 && (
            <Button variant="outline" size="sm" onClick={onClearProducts}>
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('bookmarks.clearProducts')}
            </Button>
          )}
          {tab === 'events' && savedEvents.length > 0 && (
            <Button variant="outline" size="sm" onClick={onClearEvents}>
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('bookmarks.clearEvents')}
            </Button>
          )}
        </div>

        {tab === 'articles' &&
          (savedArticles.length === 0 ? (
            <div className="mt-10 border border-dashed border-[#deded9] bg-white p-12 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-[#F36B32]" aria-hidden="true" />
              <p className="mt-4 text-sm text-[#777777]">
                {t('bookmarks.emptyArticles')}
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  bookmarked={isBookmarked(article.id)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          ))}

        {tab === 'products' &&
          (savedProducts.length === 0 ? (
            <div className="mt-10 border border-dashed border-[#deded9] bg-white p-12 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-[#F36B32]" aria-hidden="true" />
              <p className="mt-4 text-sm text-[#777777]">
                {t('bookmarks.emptyProducts')}
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  bookmarked={isProductBookmarked(product.id)}
                  onToggleBookmark={onToggleProductBookmark}
                />
              ))}
            </div>
          ))}

        {tab === 'events' &&
          (savedEvents.length === 0 ? (
            <div className="mt-10 border border-dashed border-[#deded9] bg-white p-12 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-[#F36B32]" aria-hidden="true" />
              <p className="mt-4 text-sm text-[#777777]">
                {t('bookmarks.emptyEvents')}
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {savedEvents.map((evt) => (
                <EventCard
                  key={evt.id}
                  event={evt}
                  bookmarked={isEventBookmarked(evt.id)}
                  onToggleBookmark={onToggleEventBookmark}
                />
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}

export default BookmarksPage;
