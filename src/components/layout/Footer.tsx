import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const SECTION_LINKS = [
  { to: '/news', labelKey: 'nav.news' },
  { to: '/category/marathons', labelKey: 'nav.marathons' },
  { to: '/category/trail', labelKey: 'nav.trail' },
  { to: '/training', labelKey: 'nav.training' },
  { to: '/nutrition', labelKey: 'nav.nutrition' },
  { to: '/category/technology', labelKey: 'nav.technology' },
] as const;

const EXPLORE_LINKS = [
  { to: '/events', labelKey: 'nav.events' },
  { to: '/gear', labelKey: 'nav.gear' },
  { to: '/bookmarks', labelKey: 'nav.bookmarks' },
  { to: '/search', labelKey: 'nav.search' },
] as const;

const LEGAL_LINKS = [
  { to: '/about', labelKey: 'footer.links.about' },
  { to: '/contact', labelKey: 'footer.links.contact' },
  { to: '/editorial-policy', labelKey: 'footer.links.editorialPolicy' },
  { to: '/privacy', labelKey: 'footer.links.privacy' },
  { to: '/terms', labelKey: 'footer.links.terms' },
  { to: '/copyright', labelKey: 'footer.links.copyright' },
  { to: '/corrections', labelKey: 'footer.links.corrections' },
  { to: '/affiliate-disclosure', labelKey: 'footer.links.affiliate' },
] as const;

export function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const year = new Date().getFullYear();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setFeedback({ type: 'error', text: t('newsletter.invalid') });
      return;
    }
    setFeedback({
      type: 'success',
      text: t('newsletter.success', { email: trimmed }),
    });
    setEmail('');
  };

  return (
    <footer className="bg-[#111111] text-white">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="editorial-container grid gap-8 py-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B32]">
              {t('newsletter.eyebrow')}
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              {t('newsletter.title')}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/65">
              {t('newsletter.subtitle')}
            </p>
          </div>
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="pace-newsletter-email" className="sr-only">
                {t('newsletter.placeholder')}
              </label>
              <input
                id="pace-newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t('newsletter.placeholder')}
                className="h-12 flex-1 border border-white/20 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-[#F36B32] focus:outline-none"
              />
              <Button
                type="submit"
                variant="accent"
                size="lg"
                className="h-12 shrink-0"
              >
                {t('newsletter.button')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
            {feedback && (
              <p
                role="status"
                className={`mt-3 flex items-center gap-2 text-xs ${
                  feedback.type === 'success' ? 'text-[#F36B32]' : 'text-red-400'
                }`}
              >
                {feedback.type === 'success' && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{feedback.text}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="editorial-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link to="/" className="inline-flex items-baseline gap-2">
            <span className="font-[var(--font-display)] text-4xl font-black italic tracking-[-0.06em] text-white">
              {t('brand.name')}
            </span>
            <span className="font-[var(--font-condensed)] text-sm font-bold uppercase tracking-[0.26em] text-[#F36B32]">
              {t('brand.suffix')}
            </span>
          </Link>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            {t('brand.slogan')}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
            {t('footer.tagline')}
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
            {t('footer.sectionsTitle')}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {SECTION_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="transition-colors hover:text-[#F36B32]"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
            {t('footer.magazineTitle')}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {EXPLORE_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="transition-colors hover:text-[#F36B32]"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
            {t('footer.privacy')}
          </h3>
          <p className="mt-4 border-l-2 border-[#F36B32] pl-3 text-xs leading-relaxed text-white/60">
            {t('footer.demoDisclaimer')}
          </p>
        </div>
      </div>

      {/* Legal & Institutional Links Strip */}
      <div className="border-t border-white/10">
        <div className="editorial-container py-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B32]">
            {t('footer.legalTitle')}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/65">
            {LEGAL_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="transition-colors hover:text-[#F36B32]"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="editorial-container flex flex-col items-start justify-between gap-2 py-5 text-[11px] text-white/50 sm:flex-row sm:items-center">
          <p>{t('footer.copyright', { year })}</p>
          <p className="uppercase tracking-[0.18em]">{t('footer.phase')}</p>
        </div>
      </div>
    </footer>
  );
}
