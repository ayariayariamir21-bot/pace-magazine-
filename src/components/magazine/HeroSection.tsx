import { motion } from 'framer-motion';
import { ArrowRight, Bookmark, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { Article } from '@/types/magazine';
import { formatEditorialDate, getLocalizedText } from '@/utils/formatters';

interface HeroSectionProps {
  featuredArticle: Article;
  dispatchArticles: Article[];
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
}

export function HeroSection({
  featuredArticle,
  dispatchArticles,
  isBookmarked,
  onToggleBookmark,
}: HeroSectionProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const saved = isBookmarked(featuredArticle.id);

  return (
    <section
      id="top"
      aria-label={t('hero.kicker')}
      className="border-b border-[#deded9] bg-[#111111] text-white"
    >
      <div className="editorial-container grid gap-0 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
        {/* Main Cover Story */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-[#1b1b19] sm:min-h-[500px] lg:col-span-8 lg:min-h-[560px]"
        >
          <EditorialImage
            src={featuredArticle.imageUrl}
            alt={getLocalizedText(featuredArticle.imageAlt, language)}
            loading="eager"
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-[#111111]/15"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-start p-6 sm:p-8 lg:p-10">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <CategoryBadge variant="accent">
                {t(`nav.${featuredArticle.category}`)}
              </CategoryBadge>
              <CategoryBadge variant="light">
                {featuredArticle.tag
                  ? getLocalizedText(featuredArticle.tag, language)
                  : t('hero.demoBadge')}
              </CategoryBadge>
            </div>

            <h1 className="max-w-3xl font-[var(--font-display)] text-3xl font-black leading-[1.02] tracking-[-0.03em] text-white sm:text-4xl lg:text-[52px]">
              <Link
                to={`/article/${featuredArticle.slug}`}
                className="transition-colors hover:text-[#F36B32]"
              >
                {getLocalizedText(featuredArticle.title, language)}
              </Link>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {getLocalizedText(featuredArticle.excerpt, language)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/65">
              <span>
                {t('article.by')} {featuredArticle.author}
              </span>
              <span className="tabular-nums">
                {formatEditorialDate(featuredArticle.publishedAt, language)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#F36B32]" aria-hidden="true" />
                {t('hero.minRead', { count: featuredArticle.readingTimeMinutes })}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={`/article/${featuredArticle.slug}`}
                className="inline-flex items-center justify-center gap-2 border border-[#F36B32] bg-[#F36B32] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#d9551e] hover:bg-[#d9551e]"
              >
                {t('hero.readStory')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onToggleBookmark(featuredArticle.id)}
                className="border-white/35 text-white hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <Bookmark
                  className={`h-4 w-4 ${saved ? 'fill-[#F36B32] text-[#F36B32]' : ''}`}
                  aria-hidden="true"
                />
                {saved ? t('hero.savedStory') : t('hero.saveStory')}
              </Button>
            </div>
          </div>
        </motion.article>

        {/* Right Editorial Dispatch Column */}
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          aria-label={t('hero.latestBriefs')}
          className="mt-8 flex flex-col justify-between border-t border-white/15 pt-6 lg:col-span-4 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
        >
          <div>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/15 pb-3">
              <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.24em] text-[#F36B32]">
                {t('hero.latestBriefs')}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                {t('brand.slogan')}
              </span>
            </div>

            <div className="divide-y divide-white/15">
              {dispatchArticles.map((article, index) => (
                <article key={article.id} className="py-5 first:pt-1 last:pb-2">
                  <Link
                    to={`/article/${article.slug}`}
                    className="group block w-full text-left"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                      <span className="text-[#F36B32]">
                        {String(index + 1).padStart(2, '0')} · {t(`nav.${article.category}`)}
                      </span>
                      <span className="text-white/45 tabular-nums">
                        {formatEditorialDate(article.publishedAt, language)}
                      </span>
                    </div>
                    <h2 className="font-[var(--font-display)] text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F36B32]">
                      {getLocalizedText(article.title, language)}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/60">
                      {getLocalizedText(article.excerpt, language)}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-white/15 pt-4 text-[10px] uppercase tracking-[0.2em] text-white/45">
            {t('brand.fullName')} · {t('announcement.badge')}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
