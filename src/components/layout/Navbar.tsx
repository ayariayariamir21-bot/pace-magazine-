import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Menu, Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';

const NAV_LINKS = [
  { to: '/news', labelKey: 'nav.news' },
  { to: '/category/marathons', labelKey: 'nav.marathons' },
  { to: '/events', labelKey: 'nav.events' },
  { to: '/gear', labelKey: 'nav.gear' },
  { to: '/training', labelKey: 'nav.training' },
  { to: '/trail', labelKey: 'nav.trail' },
  { to: '/nutrition', labelKey: 'nav.nutrition' },
] as const;

interface NavbarProps {
  bookmarksCount: number;
  onOpenSearch: () => void;
}

export function Navbar({ bookmarksCount, onOpenSearch }: NavbarProps) {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#deded9] bg-[#F3F3F0]/95 backdrop-blur-md">
      <div className="editorial-container flex h-16 items-center justify-between gap-3 sm:h-[72px]">
        {/* Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex shrink-0 items-baseline gap-1.5"
          aria-label={t('brand.fullName')}
        >
          <span className="font-[var(--font-display)] text-2xl font-black italic tracking-[-0.06em] text-[#111111] transition-colors group-hover:text-[#F36B32] sm:text-[28px]">
            {t('brand.name')}
          </span>
          <span className="hidden font-[var(--font-condensed)] text-xs font-bold uppercase tracking-[0.26em] text-[#777777] sm:inline">
            {t('brand.suffix')}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-[#F36B32]'
                    : 'text-[#111111] hover:text-[#F36B32]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {t(item.labelKey)}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#F36B32]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t('nav.languageLabel')}
            className="flex items-center border border-[#deded9] bg-white p-0.5 text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => changeLanguage('en')}
              aria-pressed={language === 'en'}
              className={`cursor-pointer px-2 py-1 transition-colors ${
                language === 'en'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#777777] hover:text-[#111111]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => changeLanguage('fr')}
              aria-pressed={language === 'fr'}
              className={`cursor-pointer px-2 py-1 transition-colors ${
                language === 'fr'
                  ? 'bg-[#111111] text-white'
                  : 'text-[#777777] hover:text-[#111111]'
              }`}
            >
              FR
            </button>
          </div>

          {/* Bookmarks Link */}
          <Link
            to="/bookmarks"
            aria-label={t('nav.bookmarks')}
            className="relative inline-flex h-9 w-9 items-center justify-center border border-transparent text-[#111111] transition-colors hover:border-[#deded9] hover:bg-white hover:text-[#F36B32]"
          >
            <Bookmark className="h-[18px] w-[18px]" aria-hidden="true" />
            {bookmarksCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center bg-[#F36B32] px-1 text-[9px] font-bold text-white tabular-nums">
                {bookmarksCount}
              </span>
            )}
          </Link>

          {/* Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('nav.search')}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center bg-[#111111] text-white transition-colors hover:bg-[#F36B32]"
          >
            <Search className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#deded9] bg-white text-[#111111] transition-colors hover:border-[#111111] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile"
            className="overflow-hidden border-t border-[#deded9] bg-white lg:hidden"
          >
            <div className="editorial-container divide-y divide-[#deded9] py-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex w-full items-center justify-between py-3.5 text-sm font-bold uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? 'text-[#F36B32]'
                        : 'text-[#111111] hover:text-[#F36B32]'
                    }`
                  }
                >
                  <span>{t(item.labelKey)}</span>
                  <span className="h-1.5 w-1.5 bg-[#F36B32] opacity-70" />
                </NavLink>
              ))}
              <NavLink
                to="/search"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-between py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-[#111111] hover:text-[#F36B32]"
              >
                <span>{t('nav.search')}</span>
                <Search className="h-4 w-4 text-[#F36B32]" aria-hidden="true" />
              </NavLink>
              <div className="py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777]">
                {t('brand.slogan')}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
