import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  ExternalLink,
  Link2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '@/components/magazine/ArticleCard';
import { Button } from '@/components/ui/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import {
  getAdjacentArticles,
  getArticleBySlug,
  getRelatedArticles,
} from '@/services/content/articleService';
import { useLanguage } from '@/hooks/useLanguage';
import { formatEditorialDate, getLocalizedText } from '@/utils/formatters';
import { usePageSeo } from '@/utils/seo';

interface ArticleDetailPageProps {
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
}

export function ArticleDetailPage({
  isBookmarked,
  onToggleBookmark,
}: ArticleDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const article = useMemo(() => getArticleBySlug(slug), [slug]);

  usePageSeo({
    title: article
      ? getLocalizedText(article.title, language)
      : t('article.notFoundTitle'),
    description: article
      ? getLocalizedText(article.excerpt, language)
      : t('article.notFoundText'),
    path: slug ? `/article/${slug}` : '/news',
    imageUrl: article?.imageUrl || undefined,
    type: 'article',
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: getLocalizedText(article.title, language),
          description: getLocalizedText(article.excerpt, language),
          datePublished: article.publishedAt,
          author: { '@type': 'Person', name: article.author },
          publisher: { '@type': 'Organization', name: 'PACE MAGAZINE' },
          ...(article.originalUrl ? { isBasedOn: article.originalUrl } : {}),
        }
      : undefined,
  });

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!article) {
    return (
      <div className="editorial-container py-24 text-center">
        <h1 className="font-[var(--font-display)] text-4xl font-black">
          {t('article.notFoundTitle')}
        </h1>
        <p className="mt-3 text-sm text-[#777777]">{t('article.notFoundText')}</p>
        <Link
          to="/news"
          className="mt-6 inline-flex items-center gap-2 bg-[#111111] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#F36B32]"
        >
          {t('sections.latestNews.viewAll')}
        </Link>
      </div>
    );
  }

  const saved = isBookmarked(article.id);
  const { previous: previousArticle, next: nextArticle } =
    getAdjacentArticles(article.slug);
  const relatedArticles = getRelatedArticles(article, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <article>
      {/* Reading Progress Bar */}
      <div
        role="progressbar"
        aria-label={t('article.readingProgress')}
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent"
      >
        <div
          className="h-full bg-[#F36B32] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Header */}
      <header className="border-b border-[#deded9] bg-white py-10 lg:py-16">
        <div className="editorial-container max-w-4xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777]"
          >
            <Link to="/" className="hover:text-[#F36B32]">
              {t('nav.home')}
            </Link>
            <span>/</span>
            <Link
              to={`/category/${article.category}`}
              className="hover:text-[#F36B32]"
            >
              {t(`nav.${article.category}`)}
            </Link>
            <span>/</span>
            <span className="text-[#111111]">{t('article.demoLabel')}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge variant="accent">
              {t(`nav.${article.category}`)}
            </CategoryBadge>
            <CategoryBadge variant="outline">
              {t(`article.status.${article.status}`)}
            </CategoryBadge>
            <CategoryBadge variant="outline">
              {t('article.originalLanguage', {
                lang: article.originalLanguage.toUpperCase(),
              })}
            </CategoryBadge>
          </div>

          <h1 className="mt-5 font-[var(--font-display)] text-3xl font-black leading-[1.06] tracking-[-0.03em] text-[#111111] sm:text-4xl lg:text-5xl">
            {getLocalizedText(article.title, language)}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#777777] sm:text-xl">
            {getLocalizedText(article.excerpt, language)}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#deded9] pt-5">
            <div className="text-xs">
              <p className="font-bold uppercase tracking-[0.14em] text-[#111111]">
                {t('article.by')} {article.author}
              </p>
              <p className="mt-0.5 text-[#777777]">
                {article.authorRole
                  ? `${getLocalizedText(article.authorRole, language)} · `
                  : ''}
                {formatEditorialDate(article.publishedAt, language)} ·{' '}
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-[#F36B32]" aria-hidden="true" />
                  {t('article.readingTime', { count: article.readingTimeMinutes })}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={saved ? 'accent' : 'outline'}
                size="sm"
                onClick={() => onToggleBookmark(article.id)}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${saved ? 'fill-white' : ''}`}
                  aria-hidden="true"
                />
                {saved ? t('article.saved') : t('article.save')}
              </Button>
              <Button variant="outline" size="sm" onClick={() => void handleCopyLink()}>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#F36B32]" aria-hidden="true" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? t('article.copied') : t('article.copyLink')}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <figure className="editorial-container mt-10 max-w-5xl">
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#1a1a18]">
          <EditorialImage
            src={article.imageUrl}
            alt={getLocalizedText(article.imageAlt, language)}
            loading="eager"
          />
        </div>
        {article.imageCaption && (
          <figcaption className="mt-3 text-xs text-[#777777]">
            {getLocalizedText(article.imageCaption, language)}
          </figcaption>
        )}
      </figure>

      {/* Body Content */}
      <div className="editorial-container max-w-3xl py-12 lg:py-16">
        <div className="mb-8 flex flex-col gap-3 border-l-2 border-[#F36B32] bg-white p-5 text-xs leading-relaxed text-[#777777] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold uppercase tracking-[0.14em] text-[#111111]">
              {t('article.sourceLabel')}: {article.sourceName}
            </p>
            <p className="mt-1">
              {article.isDemo
                ? t('article.demoNotice')
                : t('article.importedNotice', { source: article.sourceName })}
            </p>
          </div>
          {article.originalUrl && (
            <a
              href={article.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 bg-[#111111] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#F36B32]"
            >
              <span>{t('article.readOriginal')}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="space-y-10">
          {article.sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="font-[var(--font-display)] text-2xl font-extrabold tracking-[-0.02em] text-[#111111]">
                {getLocalizedText(section.heading, language)}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-[1.75] text-[#111111]/85 sm:text-lg">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{getLocalizedText(paragraph, language)}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Article navigation"
          className="mt-14 grid gap-4 border-t border-[#deded9] pt-8 sm:grid-cols-2"
        >
          {previousArticle ? (
            <Link
              to={`/article/${previousArticle.slug}`}
              className="group border border-[#deded9] bg-white p-5 transition-colors hover:border-[#111111]"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F36B32]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {t('article.previous')}
              </span>
              <p className="mt-2 font-[var(--font-display)] text-base font-bold text-[#111111] group-hover:text-[#F36B32]">
                {getLocalizedText(previousArticle.title, language)}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextArticle && (
            <Link
              to={`/article/${nextArticle.slug}`}
              className="group border border-[#deded9] bg-white p-5 text-right transition-colors hover:border-[#111111]"
            >
              <span className="inline-flex items-center justify-end gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F36B32]">
                {t('article.next')}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-2 font-[var(--font-display)] text-base font-bold text-[#111111] group-hover:text-[#F36B32]">
                {getLocalizedText(nextArticle.title, language)}
              </p>
            </Link>
          )}
        </nav>
      </div>

      {/* Related Stories */}
      <section className="border-t border-[#deded9] bg-white py-14 lg:py-20">
        <div className="editorial-container">
          <h2 className="font-[var(--font-display)] text-2xl font-extrabold tracking-[-0.02em] text-[#111111] sm:text-3xl">
            {t('article.related')}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related) => (
              <ArticleCard
                key={related.id}
                article={related}
                bookmarked={isBookmarked(related.id)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

export default ArticleDetailPage;
