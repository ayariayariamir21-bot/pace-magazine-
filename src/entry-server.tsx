import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import '@/i18n';
import { setAppLanguage } from '@/i18n';
import { EditorialLayout } from '@/components/layout/EditorialLayout';
import { hydratePublishedArticles } from '@/services/content/contentRepository';
import { ArticleDetailPage } from '@/pages/ArticleDetailPage';
import { BookmarksPage } from '@/pages/BookmarksPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { EventDetailPage } from '@/pages/EventDetailPage';
import { EventsPage } from '@/pages/EventsPage';
import { GearPage } from '@/pages/GearPage';
import { HomePage } from '@/pages/HomePage';
import { InstitutionalPage } from '@/pages/InstitutionalPage';
import { NewsPage } from '@/pages/NewsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { SearchPage } from '@/pages/SearchPage';
import { StudioPage } from '@/pages/StudioPage';
import type { Article } from '@/types';

const noop = () => {};
const alwaysFalse = () => false;

export interface RenderOptions {
  url: string;
  publishedArticles: Article[];
}

export function renderRoute({ url, publishedArticles }: RenderOptions): string {
  setAppLanguage('en');
  hydratePublishedArticles(publishedArticles);

  return renderToString(
    <StaticRouter location={url}>
      <EditorialLayout bookmarksCount={0}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
                isProductBookmarked={alwaysFalse}
                onToggleProductBookmark={noop}
              />
            }
          />
          <Route
            path="/news"
            element={
              <NewsPage
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
              />
            }
          />
          <Route
            path="/article/:slug"
            element={
              <ArticleDetailPage
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
              />
            }
          />
          <Route
            path="/category/:slug"
            element={
              <CategoryPage
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
              />
            }
          />
          <Route
            path="/events"
            element={
              <EventsPage
                isEventBookmarked={alwaysFalse}
                onToggleEventBookmark={noop}
              />
            }
          />
          <Route
            path="/events/:slug"
            element={
              <EventDetailPage
                isEventBookmarked={alwaysFalse}
                onToggleEventBookmark={noop}
              />
            }
          />
          <Route
            path="/gear"
            element={
              <GearPage
                isProductBookmarked={alwaysFalse}
                onToggleProductBookmark={noop}
              />
            }
          />
          <Route
            path="/gear/:slug"
            element={
              <ProductDetailPage
                isProductBookmarked={alwaysFalse}
                onToggleProductBookmark={noop}
              />
            }
          />
          <Route
            path="/training"
            element={
              <CategoryPage
                fixedCategory="training"
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
              />
            }
          />
          <Route
            path="/trail"
            element={
              <CategoryPage
                fixedCategory="trail"
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
              />
            }
          />
          <Route
            path="/nutrition"
            element={
              <CategoryPage
                fixedCategory="nutrition"
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
              />
            }
          />
          <Route
            path="/bookmarks"
            element={
              <BookmarksPage
                savedIds={[]}
                savedProductIds={[]}
                savedEventIds={[]}
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
                isProductBookmarked={alwaysFalse}
                onToggleProductBookmark={noop}
                isEventBookmarked={alwaysFalse}
                onToggleEventBookmark={noop}
                onClearArticles={noop}
                onClearProducts={noop}
                onClearEvents={noop}
              />
            }
          />
          <Route
            path="/search"
            element={
              <SearchPage
                isBookmarked={alwaysFalse}
                onToggleBookmark={noop}
                isProductBookmarked={alwaysFalse}
                onToggleProductBookmark={noop}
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
      </EditorialLayout>
    </StaticRouter>,
  );
}
