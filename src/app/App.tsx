import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EditorialLayout } from '@/components/layout/EditorialLayout';
import { useBookmarks } from '@/hooks/useBookmarks';

const HomePage = lazy(() => import('@/pages/HomePage'));
const NewsPage = lazy(() => import('@/pages/NewsPage'));
const ArticleDetailPage = lazy(() => import('@/pages/ArticleDetailPage'));
const CategoryPage = lazy(() => import('@/pages/CategoryPage'));
const EventsPage = lazy(() => import('@/pages/EventsPage'));
const EventDetailPage = lazy(() => import('@/pages/EventDetailPage'));
const GearPage = lazy(() => import('@/pages/GearPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'));
const BookmarksPage = lazy(() => import('@/pages/BookmarksPage'));
const SearchPage = lazy(() => import('@/pages/SearchPage'));
const InstitutionalPage = lazy(() => import('@/pages/InstitutionalPage'));
const StudioPage = lazy(() => import('@/pages/StudioPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 animate-spin border-2 border-[#deded9] border-t-[#F36B32]" />
    </div>
  );
}

export function App() {
  const {
    savedIds,
    savedProductIds,
    savedEventIds,
    totalBookmarksCount,
    toggleBookmark,
    isBookmarked,
    toggleProductBookmark,
    isProductBookmarked,
    toggleEventBookmark,
    isEventBookmarked,
    clearBookmarks,
    clearProductBookmarks,
    clearEventBookmarks,
  } = useBookmarks();

  return (
    <BrowserRouter>
      <EditorialLayout bookmarksCount={totalBookmarksCount}>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                  isProductBookmarked={isProductBookmarked}
                  onToggleProductBookmark={toggleProductBookmark}
                />
              }
            />
            <Route
              path="/news"
              element={
                <NewsPage
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/article/:slug"
              element={
                <ArticleDetailPage
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/category/:slug"
              element={
                <CategoryPage
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/events"
              element={
                <EventsPage
                  isEventBookmarked={isEventBookmarked}
                  onToggleEventBookmark={toggleEventBookmark}
                />
              }
            />
            <Route
              path="/events/:slug"
              element={
                <EventDetailPage
                  isEventBookmarked={isEventBookmarked}
                  onToggleEventBookmark={toggleEventBookmark}
                />
              }
            />
            <Route
              path="/gear"
              element={
                <GearPage
                  isProductBookmarked={isProductBookmarked}
                  onToggleProductBookmark={toggleProductBookmark}
                />
              }
            />
            <Route
              path="/gear/:slug"
              element={
                <ProductDetailPage
                  isProductBookmarked={isProductBookmarked}
                  onToggleProductBookmark={toggleProductBookmark}
                />
              }
            />
            <Route
              path="/training"
              element={
                <CategoryPage
                  fixedCategory="training"
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/trail"
              element={
                <CategoryPage
                  fixedCategory="trail"
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/nutrition"
              element={
                <CategoryPage
                  fixedCategory="nutrition"
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                />
              }
            />
            <Route
              path="/bookmarks"
              element={
                <BookmarksPage
                  savedIds={savedIds}
                  savedProductIds={savedProductIds}
                  savedEventIds={savedEventIds}
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                  isProductBookmarked={isProductBookmarked}
                  onToggleProductBookmark={toggleProductBookmark}
                  isEventBookmarked={isEventBookmarked}
                  onToggleEventBookmark={toggleEventBookmark}
                  onClearArticles={clearBookmarks}
                  onClearProducts={clearProductBookmarks}
                  onClearEvents={clearEventBookmarks}
                />
              }
            />
            <Route
              path="/search"
              element={
                <SearchPage
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                  isProductBookmarked={isProductBookmarked}
                  onToggleProductBookmark={toggleProductBookmark}
                />
              }
            />
            <Route path="/about" element={<InstitutionalPage slug="about" />} />
            <Route path="/contact" element={<InstitutionalPage slug="contact" />} />
            <Route
              path="/editorial-policy"
              element={<InstitutionalPage slug="editorial-policy" />}
            />
            <Route path="/privacy" element={<InstitutionalPage slug="privacy" />} />
            <Route path="/terms" element={<InstitutionalPage slug="terms" />} />
            <Route
              path="/copyright"
              element={<InstitutionalPage slug="copyright" />}
            />
            <Route
              path="/corrections"
              element={<InstitutionalPage slug="corrections" />}
            />
            <Route
              path="/affiliate-disclosure"
              element={<InstitutionalPage slug="affiliate-disclosure" />}
            />
            <Route path="/studio" element={<StudioPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </EditorialLayout>
    </BrowserRouter>
  );
}

export default App;
