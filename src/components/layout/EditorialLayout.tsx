import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { usePublishedContent } from '@/hooks/usePublishedContent';
import { searchAll } from '@/services/content/searchService';
import { useLanguage } from '@/hooks/useLanguage';
import { formatEditorialDate, getLocalizedText } from '@/utils/formatters';

interface EditorialLayoutProps {
  bookmarksCount: number;
  children: ReactNode;
}

export function EditorialLayout({
  bookmarksCount,
  children,
}: EditorialLayoutProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const isOnline = useOnlineStatus();
  usePublishedContent();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const searchResults = useMemo(() => searchAll(query), [query]);
  const matchingArticles = query.trim()
    ? searchResults.articles.slice(0, 4)
    : searchResults.articles.slice(0, 3);
  const matchingEvents = query.trim()
    ? searchResults.events.slice(0, 3)
    : searchResults.events.slice(0, 2);
  const matchingProducts = query.trim()
    ? searchResults.products.slice(0, 3)
    : searchResults.products.slice(0, 2);

  const totalResults =
    matchingArticles.length + matchingEvents.length + matchingProducts.length;

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F3F0] text-[#111111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-white"
      >
        {t('nav.skipToContent')}
      </a>
      <AnnouncementBar />
      <Navbar
        bookmarksCount={bookmarksCount}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {!isOnline && (
        <div
          role="status"
          className="bg-[#F36B32] px-4 py-2 text-center text-xs font-bold uppercase tracking-[0.14em] text-white"
        >
          {t('nav.offlineBanner')}
        </div>
      )}

      <main id="main-content" className="flex-1">{children}</main>

      <Footer />

      {/* Global Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-12 backdrop-blur-xs sm:pt-20"
            onClick={() => setSearchOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={t('search.title')}
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl border border-[#deded9] bg-[#F3F3F0] shadow-2xl"
            >
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSearchOpen(false);
                  const encoded = encodeURIComponent(query.trim());
                  void navigate(encoded ? `/search?q=${encoded}` : '/search');
                }}
                className="flex items-center gap-3 border-b border-[#deded9] bg-white px-5 py-4"
              >
                <Search className="h-5 w-5 shrink-0 text-[#F36B32]" aria-hidden="true" />
                <input
                  type="search"
                  autoFocus
                  aria-label={t('nav.searchPlaceholder')}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('nav.searchPlaceholder')}
                  className="w-full bg-transparent text-base text-[#111111] placeholder:text-[#777777] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label={t('nav.closeSearch')}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#111111] hover:text-[#F36B32]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>

              <div className="max-h-[65vh] overflow-y-auto p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
                  <span>{t('search.resultsCount', { count: totalResults })}</span>
                  <Link
                    to={
                      query.trim()
                        ? `/search?q=${encodeURIComponent(query.trim())}`
                        : '/search'
                    }
                    onClick={() => setSearchOpen(false)}
                    className="inline-flex items-center gap-1 text-[#F36B32] hover:text-[#111111]"
                  >
                    <span>{t('search.openFullSearch')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {totalResults === 0 ? (
                  <p className="py-8 text-center text-sm text-[#777777]">
                    {t('search.noResults', { query })}
                  </p>
                ) : (
                  <div className="space-y-5">
                    {matchingArticles.length > 0 && (
                      <div>
                        <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
                          {t('search.articlesGroup')}
                        </h3>
                        <div className="divide-y divide-[#deded9] border border-[#deded9] bg-white">
                          {matchingArticles.map((article) => (
                            <Link
                              key={article.id}
                              to={`/article/${article.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between gap-4 p-3.5 transition-colors hover:bg-[#F3F3F0]"
                            >
                              <div className="min-w-0">
                                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F36B32]">
                                  {t(`nav.${article.category}`)}
                                </span>
                                <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#111111]">
                                  {getLocalizedText(article.title, language)}
                                </p>
                              </div>
                              <span className="shrink-0 text-[10px] text-[#777777] tabular-nums">
                                {formatEditorialDate(article.publishedAt, language)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchingEvents.length > 0 && (
                      <div>
                        <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
                          {t('search.eventsGroup')}
                        </h3>
                        <div className="divide-y divide-[#deded9] border border-[#deded9] bg-white">
                          {matchingEvents.map((evt) => (
                            <Link
                              key={evt.id}
                              to={`/events/${evt.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between gap-4 p-3.5 transition-colors hover:bg-[#F3F3F0]"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#111111]">
                                  {evt.name}
                                </p>
                                <p className="text-xs text-[#777777]">
                                  {getLocalizedText(evt.city, language)},{' '}
                                  {getLocalizedText(evt.country, language)}
                                </p>
                              </div>
                              <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                                {getLocalizedText(evt.monthLabel, language)}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchingProducts.length > 0 && (
                      <div>
                        <h3 className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
                          {t('search.productsGroup')}
                        </h3>
                        <div className="divide-y divide-[#deded9] border border-[#deded9] bg-white">
                          {matchingProducts.map((product) => (
                            <Link
                              key={product.id}
                              to={`/gear/${product.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center justify-between gap-4 p-3.5 transition-colors hover:bg-[#F3F3F0]"
                            >
                              <div className="min-w-0">
                                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#777777]">
                                  {product.brand}
                                </span>
                                <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#111111]">
                                  {product.name}
                                </p>
                              </div>
                              <span className="shrink-0 text-[10px] font-bold text-[#111111]">
                                {product.priceIndicator}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
