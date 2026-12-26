import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArticleCard } from '@/components/magazine/ArticleCard';
import { CategoryCard } from '@/components/magazine/CategoryCard';
import { EventCard } from '@/components/magazine/EventCard';
import { HeroSection } from '@/components/magazine/HeroSection';
import { ProductCard } from '@/components/magazine/ProductCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  getAllArticles,
  getFeaturedArticle,
} from '@/services/content/articleService';
import { getAllCategories } from '@/services/content/categoryService';
import {
  getRepositoryEvents,
  getRepositoryProducts,
} from '@/services/content/contentRepository';
import type { CategorySlug } from '@/types';
import { usePageSeo } from '@/utils/seo';

const FILTER_OPTIONS: Array<CategorySlug | 'all'> = [
  'all',
  'news',
  'marathons',
  'gear',
  'training',
  'trail',
  'nutrition',
  'technology',
];

interface HomePageProps {
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
  isProductBookmarked: (id: string) => boolean;
  onToggleProductBookmark: (id: string) => void;
}

const ALL_ARTICLES = getAllArticles();
const FEATURED_ARTICLE = getFeaturedArticle();
const DISPATCH_ARTICLES = ALL_ARTICLES.filter(
  (a) => a.id !== FEATURED_ARTICLE.id,
).slice(0, 3);
const HOME_EVENTS = getRepositoryEvents().slice(0, 4);
const HOME_PRODUCTS = getRepositoryProducts().slice(0, 3);
const HOME_CATEGORIES = getAllCategories();

export function HomePage({
  isBookmarked,
  onToggleBookmark,
  isProductBookmarked,
  onToggleProductBookmark,
}: HomePageProps) {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>('all');

  usePageSeo({
    title: 'PACE MAGAZINE — The World of Running. One Destination.',
    description: t('sections.latestNews.subtitle'),
    path: '/',
  });

  const newsGridArticles =
    activeCategory === 'all'
      ? ALL_ARTICLES.filter((a) => a.id !== FEATURED_ARTICLE.id).slice(0, 6)
      : ALL_ARTICLES.filter((a) => a.category === activeCategory).slice(0, 6);

  return (
    <>
      <HeroSection
        featuredArticle={FEATURED_ARTICLE}
        dispatchArticles={DISPATCH_ARTICLES}
        isBookmarked={isBookmarked}
        onToggleBookmark={onToggleBookmark}
      />

      {/* Latest Running News */}
      <section
        id="latest-news"
        className="border-b border-[#deded9] py-16 lg:py-24"
      >
        <div className="editorial-container">
          <SectionHeader
            eyebrow={t('sections.latestNews.eyebrow')}
            title={t('sections.latestNews.title')}
            subtitle={t('sections.latestNews.subtitle')}
            action={
              <Link
                to="/news"
                className="inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <span>{t('sections.latestNews.viewAll')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div
            role="tablist"
            aria-label={t('sections.latestNews.eyebrow')}
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option)}
                  className={`cursor-pointer border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#deded9] bg-white text-[#111111] hover:border-[#F36B32] hover:text-[#F36B32]'
                  }`}
                >
                  {option === 'all'
                    ? t('sections.latestNews.allCategories')
                    : t(`nav.${option}`)}
                </button>
              );
            })}
          </div>

          {newsGridArticles.length === 0 ? (
            <p className="mt-12 border border-dashed border-[#deded9] bg-white p-10 text-center text-sm text-[#777777]">
              {t('sections.latestNews.emptyState')}
            </p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {newsGridArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                >
                  <ArticleCard
                    article={article}
                    bookmarked={isBookmarked(article.id)}
                    onToggleBookmark={onToggleBookmark}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Marathons & Events */}
      <section className="bg-[#111111] py-16 text-white lg:py-24">
        <div className="editorial-container">
          <SectionHeader
            dark
            eyebrow={t('sections.events.eyebrow')}
            title={t('sections.events.title')}
            subtitle={t('sections.events.subtitle')}
            action={
              <Link
                to="/events"
                className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#F36B32] hover:bg-[#F36B32]"
              >
                <span>{t('sections.events.viewAll')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {HOME_EVENTS.map((evt, index) => (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <EventCard event={evt} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gear Preview */}
      <section className="border-b border-[#deded9] bg-white py-16 lg:py-24">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={t('sections.gear.eyebrow')}
            title={t('sections.gear.title')}
            subtitle={t('sections.gear.subtitle')}
            action={
              <Link
                to="/gear"
                className="inline-flex items-center gap-2 border border-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <span>{t('sections.gear.viewAll')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                bookmarked={isProductBookmarked(product.id)}
                onToggleBookmark={onToggleProductBookmark}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Categories */}
      <section className="border-b border-[#deded9] py-16 lg:py-24">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={t('sections.categories.eyebrow')}
            title={t('sections.categories.title')}
            subtitle={t('sections.categories.subtitle')}
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_CATEGORIES.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="bg-white py-16 lg:py-24">
        <div className="editorial-container max-w-4xl text-center">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.26em] text-[#F36B32]">
            {t('sections.manifesto.eyebrow')}
          </span>
          <blockquote className="mt-6 font-[var(--font-display)] text-2xl font-extrabold leading-[1.2] tracking-[-0.03em] text-[#111111] sm:text-3xl lg:text-4xl">
            “{t('sections.manifesto.quote')}”
          </blockquote>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
            {t('brand.slogan')} — {t('sections.manifesto.note')}
          </p>
        </div>
      </section>
    </>
  );
}

export default HomePage;
