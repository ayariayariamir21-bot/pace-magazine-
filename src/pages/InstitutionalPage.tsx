import { ArrowLeft, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  INSTITUTIONAL_BY_SLUG,
  type InstitutionalSlug,
} from '@/data/institutionalContent';
import { useLanguage } from '@/hooks/useLanguage';
import { getLocalizedText } from '@/utils/formatters';
import { usePageSeo } from '@/utils/seo';

interface InstitutionalPageProps {
  slug: InstitutionalSlug;
}

export function InstitutionalPage({ slug }: InstitutionalPageProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const page = INSTITUTIONAL_BY_SLUG.get(slug)!;

  usePageSeo({
    title: getLocalizedText(page.title, language),
    description: getLocalizedText(page.description, language),
    path: page.path,
  });

  return (
    <article className="py-12 lg:py-16">
      <div className="editorial-container max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:text-[#F36B32]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('notFound.homeCta')}</span>
        </Link>

        <div className="mt-8">
          <SectionHeader
            as="h1"
            eyebrow={getLocalizedText(page.eyebrow, language)}
            title={getLocalizedText(page.title, language)}
            subtitle={getLocalizedText(page.subtitle, language)}
          />
        </div>

        {page.notice && (
          <div className="mt-8 flex items-start gap-3 border-l-2 border-[#F36B32] bg-white p-5 text-xs leading-relaxed text-[#777777]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#F36B32]"
              aria-hidden="true"
            />
            <p>{getLocalizedText(page.notice, language)}</p>
          </div>
        )}

        <div className="mt-10 space-y-10">
          {page.sections.map((section, idx) => (
            <section
              key={idx}
              className="border border-[#deded9] bg-white p-6 sm:p-8"
            >
              <h2 className="font-[var(--font-display)] text-xl font-extrabold tracking-[-0.02em] text-[#111111] sm:text-2xl">
                {getLocalizedText(section.heading, language)}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-[1.75] text-[#111111]/85 sm:text-base">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{getLocalizedText(paragraph, language)}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export default InstitutionalPage;
