import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '@/components/magazine/ArticleCard';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getArticlesByCategory } from '@/services/content/articleService';
import {
  getAllCategories,
  resolveCategorySlug,
} from '@/services/content/categoryService';
import { useLanguage } from '@/hooks/useLanguage';
import type { CategorySlug } from '@/types';
import { getLocalizedText } from '@/utils/formatters';
import { usePageSeo } from '@/utils/seo';

interface CategoryPageProps {
  fixedCategory?: CategorySlug;
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
}

export function CategoryPage({
  fixedCategory,
  isBookmarked,
  onToggleBookmark,
}: CategoryPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { language } = useLanguage();

  const resolvedCategory = fixedCategory ?? resolveCategorySlug(slug);
  const categoryTitle = resolvedCategory
    ? t(`nav.${resolvedCategory}`)
    : t('categoryPage.notFoundTitle');
  const categoryDesc = resolvedCategory
    ? t(`sections.categories.descriptions.${resolvedCategory}`)
    : t('categoryPage.notFoundText');

  usePageSeo({
    title: categoryTitle,
    description: categoryDesc,
    path: fixedCategory
      ? `/${fixedCategory}`
      : `/category/${slug ?? ''}`,
  });

  if (!resolvedCategory) {
    return (
      <div className="editorial-container py-24 text-center">
        <h1 className="font-[var(--font-display)] text-4xl font-black">
          {t('categoryPage.notFoundTitle')}
        </h1>
        <p className="mt-3 text-sm text-[#777777]">
          {t('categoryPage.notFoundText')}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#F36B32]"
        >
          {t('notFound.homeCta')}
        </Link>
      </div>
    );
  }

  const articles = getArticlesByCategory(resolvedCategory);
  const categories = getAllCategories();
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="py-12 lg:py-16">
      <div className="editorial-container">
        <SectionHeader
          as="h1"
          eyebrow={t('sections.categories.eyebrow')}
          title={categoryTitle}
          subtitle={categoryDesc}
        />

        {/* Quick Desk Links */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className={`border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                cat.slug === resolvedCategory
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#deded9] bg-white text-[#111111] hover:border-[#F36B32] hover:text-[#F36B32]'
              }`}
            >
              {t(`nav.${cat.slug}`)}
            </Link>
          ))}
        </div>

        {featured ? (
          <>
            <article className="group mt-10 grid overflow-hidden border border-[#deded9] bg-white lg:grid-cols-12">
              <div className="relative aspect-[16/10] bg-[#1a1a18] lg:col-span-7 lg:aspect-auto">
                <Link to={`/article/${featured.slug}`} className="block h-full w-full">
                  <EditorialImage
                    src={featured.imageUrl}
                    alt={getLocalizedText(featured.imageAlt, language)}
                    loading="eager"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
                <CategoryBadge variant="accent" className="self-start">
                  {t('categoryPage.featuredLabel')}
                </CategoryBadge>
                <h2 className="mt-4 font-[var(--font-display)] text-2xl font-black leading-tight tracking-[-0.02em] sm:text-3xl">
                  <Link
                    to={`/article/${featured.slug}`}
                    className="hover:text-[#F36B32]"
                  >
                    {getLocalizedText(featured.title, language)}
                  </Link>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#777777]">
                  {getLocalizedText(featured.excerpt, language)}
                </p>
                <Link
                  to={`/article/${featured.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] hover:text-[#F36B32]"
                >
                  <span>{t('article.readMore')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {rest.length > 0 && (
              <section className="mt-12">
                <h3 className="mb-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
                  {t('categoryPage.collectionTitle')}
                </h3>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((article) => (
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
          </>
        ) : (
          <p className="mt-10 border border-dashed border-[#deded9] bg-white p-12 text-center text-sm text-[#777777]">
            {t('categoryPage.emptyState')}
          </p>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;
