import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArticleCard } from '@/components/magazine/ArticleCard';
import { Button } from '@/components/ui/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  filterArticles,
  getAllArticles,
  getFeaturedArticle,
  getPopularArticles,
} from '@/services/content/articleService';
import { useLanguage } from '@/hooks/useLanguage';
import { usePublishedContent } from '@/hooks/usePublishedContent';
import type { CategorySlug, ContentStatus } from '@/types';
import { formatEditorialDate, getLocalizedText } from '@/utils/formatters';
import { usePageSeo } from '@/utils/seo';

const CATEGORIES: Array<CategorySlug | 'all'> = [
  'all',
  'news',
  'marathons',
  'gear',
  'training',
  'trail',
  'nutrition',
  'technology',
];

const PAGE_SIZE = 6;

interface NewsPageProps {
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
}

export function NewsPage({ isBookmarked, onToggleBookmark }: NewsPageProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const [category, setCategory] = useState<CategorySlug | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ContentStatus | 'all'>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  usePageSeo({
    title: t('newsPage.title'),
    description: t('newsPage.subtitle'),
    path: '/news',
  });

  const { isLoading: isLoadingPublished, error: publishedError } =
    usePublishedContent();
  const featuredArticle = useMemo(() => getFeaturedArticle(), []);

  const popularArticles = useMemo(() => getPopularArticles(4), []);

  const availableSourcesMap = new Map<string, string>();
  getAllArticles().forEach((article) => {
    availableSourcesMap.set(article.sourceId, article.sourceName);
  });
  const availableSources = Array.from(availableSourcesMap.entries());

  const filteredArticles = filterArticles({
    category,
    status: statusFilter,
    sourceId: sourceFilter,
    query: searchQuery,
    sortBy,
  });

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="py-12 lg:py-16">
      <div className="editorial-container">
        <SectionHeader
          as="h1"
          eyebrow={t('newsPage.eyebrow')}
          title={t('newsPage.title')}
          subtitle={t('newsPage.subtitle')}
        />

        {(isLoadingPublished || publishedError) && (
          <div
            role="status"
            className="mt-6 border border-[#deded9] bg-white px-4 py-3 text-xs text-[#777777]"
          >
            {isLoadingPublished
              ? t('newsPage.loadingFeed')
              : t('newsPage.feedError')}
          </div>
        )}

        {/* Featured Story + Popular Sidebar */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <article className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden bg-[#111111] lg:col-span-8">
            <EditorialImage
              src={featuredArticle.imageUrl}
              alt={getLocalizedText(featuredArticle.imageAlt, language)}
              loading="eager"
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap gap-2">
                <CategoryBadge variant="accent">
                  {t('newsPage.featuredLabel')}
                </CategoryBadge>
                <CategoryBadge variant="light">
                  {t(`nav.${featuredArticle.category}`)}
                </CategoryBadge>
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-black leading-tight tracking-[-0.03em] text-white sm:text-3xl">
                <Link
                  to={`/article/${featuredArticle.slug}`}
                  className="hover:text-[#F36B32]"
                >
                  {getLocalizedText(featuredArticle.title, language)}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-white/80">
                {getLocalizedText(featuredArticle.excerpt, language)}
              </p>
              <Link
                to={`/article/${featuredArticle.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F36B32] hover:text-white"
              >
                <span>{t('article.readMore')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <aside className="border border-[#deded9] bg-white p-6 lg:col-span-4">
            <h3 className="border-b border-[#deded9] pb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
              {t('newsPage.popularTitle')}
            </h3>
            <ol className="divide-y divide-[#deded9]">
              {popularArticles.map((article, idx) => (
                <li key={article.id} className="py-4 first:pt-4 last:pb-0">
                  <Link
                    to={`/article/${article.slug}`}
                    className="group flex items-start gap-3"
                  >
                    <span className="font-[var(--font-condensed)] text-2xl font-extrabold leading-none text-[#F36B32]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="font-[var(--font-display)] text-sm font-bold leading-snug text-[#111111] transition-colors group-hover:text-[#F36B32]">
                        {getLocalizedText(article.title, language)}
                      </p>
                      <span className="mt-1 block text-[10px] uppercase tracking-[0.14em] text-[#777777]">
                        {formatEditorialDate(article.publishedAt, language)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* Filters Toolbar */}
        <div className="mt-12 flex flex-col gap-4 border-y border-[#deded9] py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={t('newsPage.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder={t('newsPage.searchPlaceholder')}
              className="h-11 w-full border border-[#deded9] bg-white pl-10 pr-4 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={t('newsPage.filterStatus')}
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as ContentStatus | 'all');
                setVisibleCount(PAGE_SIZE);
              }}
              className="h-10 border border-[#deded9] bg-white px-3 text-xs font-semibold text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="all">{t('newsPage.allStatuses')}</option>
              <option value="imported">{t('article.status.imported')}</option>
              <option value="demo">{t('article.status.demo')}</option>
              <option value="verified">{t('article.status.verified')}</option>
            </select>

            <select
              aria-label={t('newsPage.filterSource')}
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="h-10 border border-[#deded9] bg-white px-3 text-xs font-semibold text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="all">{t('newsPage.allSources')}</option>
              {availableSources.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>

            <span className="ml-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#777777]">
              {t('newsPage.sortLabel')}:
            </span>
            <button
              type="button"
              onClick={() => setSortBy('latest')}
              className={`cursor-pointer border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] ${
                sortBy === 'latest'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#deded9] bg-white text-[#111111]'
              }`}
            >
              {t('newsPage.sortLatest')}
            </button>
            <button
              type="button"
              onClick={() => setSortBy('popular')}
              className={`cursor-pointer border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] ${
                sortBy === 'popular'
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#deded9] bg-white text-[#111111]'
              }`}
            >
              {t('newsPage.sortPopular')}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`cursor-pointer border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-[#F36B32] bg-[#F36B32] text-white'
                    : 'border-[#deded9] bg-white text-[#111111] hover:border-[#111111]'
                }`}
              >
                {item === 'all'
                  ? t('sections.latestNews.allCategories')
                  : t(`nav.${item}`)}
              </button>
            );
          })}
        </div>

        {/* Results Grid */}
        {displayedArticles.length === 0 ? (
          <p className="mt-10 border border-dashed border-[#deded9] bg-white p-12 text-center text-sm text-[#777777]">
            {t('sections.latestNews.emptyState')}
          </p>
        ) : (
          <>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  bookmarked={isBookmarked(article.id)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#deded9] pt-6 sm:flex-row">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#777777]">
                {t('newsPage.showingCount', {
                  shown: displayedArticles.length,
                  total: filteredArticles.length,
                })}
              </p>
              {visibleCount < filteredArticles.length && (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                >
                  {t('newsPage.loadMore')}
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default NewsPage;
