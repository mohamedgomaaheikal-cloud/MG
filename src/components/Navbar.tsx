import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { ASSETS, COMPANY, Language, UI } from '../data/shieldData';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  lang: Language;
  theme: 'dark' | 'light';
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#operations', label: UI.nav.operations[lang] },
    { href: '#capabilities', label: UI.nav.capabilities[lang] },
    { href: '#about', label: UI.nav.about[lang] },
    { href: '#clients', label: UI.nav.clients[lang] },
    { href: '#location', label: UI.nav.location[lang] },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5'
          : 'py-3.5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex h-14 items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-panel-strong shadow-lg'
              : 'border border-white/15 bg-slate-950/35 backdrop-blur-xl shadow-[0_12px_36px_-16px_rgba(0,0,0,0.45)] dark:bg-slate-950/45'
          }`}
        >
          {/* Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 p-1 backdrop-blur-md transition group-hover:border-[#F2A84B]/50">
              <img
                src={ASSETS.logo}
                alt={COMPANY.name}
                className="h-full w-full object-contain"
              />
            </div>
            <span
              className={`font-display text-sm font-bold tracking-tight sm:text-base ${
                scrolled
                  ? 'text-slate-900 dark:text-white'
                  : 'text-white'
              }`}
            >
              {lang === 'en' ? 'Shield Engineering' : 'شيلد الهندسية'}
            </span>
          </a>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition ${
                  scrolled
                    ? 'text-slate-700 hover:text-slate-950 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/8'
                    : 'text-slate-100/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Install + Language & Theme Switchers */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton lang={lang} scrolled={scrolled} variant="navbar" />

            <div
              className={`flex items-center rounded-xl border p-0.5 transition ${
                scrolled
                  ? 'border-slate-900/10 bg-slate-900/5 dark:border-white/12 dark:bg-white/6'
                  : 'border-white/20 bg-white/10'
              }`}
            >
              {/* Language Switch */}
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === 'en' ? 'Switch language to Arabic' : 'تغيير اللغة إلى الإنجليزية'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  scrolled
                    ? 'text-slate-800 hover:bg-white/80 dark:text-slate-100 dark:hover:bg-white/12'
                    : 'text-white hover:bg-white/15'
                }`}
              >
                <Globe className="h-3.5 w-3.5 text-[#D98824] dark:text-[#F2A84B]" />
                <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
              </button>

              <span
                className={`h-4 w-px ${
                  scrolled ? 'bg-slate-900/10 dark:bg-white/15' : 'bg-white/20'
                }`}
                aria-hidden="true"
              />

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'dark'
                    ? lang === 'en'
                      ? 'Switch to light mode'
                      : 'التبديل إلى الوضع الفاتح'
                    : lang === 'en'
                    ? 'Switch to dark mode'
                    : 'التبديل إلى الوضع الداكن'
                }
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition cursor-pointer ${
                  scrolled
                    ? 'text-slate-800 hover:bg-white/80 dark:text-slate-100 dark:hover:bg-white/12'
                    : 'text-white hover:bg-white/15'
                }`}
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-[#F2A84B]" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border transition cursor-pointer ${
                scrolled
                  ? 'border-slate-900/10 bg-white/60 text-slate-900 dark:border-white/12 dark:bg-white/8 dark:text-white'
                  : 'border-white/20 bg-white/10 text-white'
              }`}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="mt-2 md:hidden glass-panel-strong rounded-2xl p-3 shadow-2xl">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-900/5 dark:text-slate-100 dark:hover:bg-white/8"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-2.5 border-t border-slate-900/8 pt-2.5 dark:border-white/10">
              <PWAInstallButton lang={lang} scrolled={scrolled} variant="drawer" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
