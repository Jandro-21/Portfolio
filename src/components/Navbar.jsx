import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Navbar() {
  const { language, t, toggleLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = e => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  const openMenu = () => {
    lastFocusedRef.current = document.activeElement;
    setMobileOpen(true);
  };

  const closeMenu = () => {
    setMobileOpen(false);
    lastFocusedRef.current?.focus();
  };

  const toggleMenu = () => {
    if (mobileOpen) closeMenu();
    else openMenu();
  };

  const navLinks = [
    { key: 'projects', href: '#projects' },
    { key: 'skills', href: '#skills' },
    { key: 'contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/70 backdrop-blur-md border-b border-neutral-800"
        role="navigation"
        aria-label={t('nav.projects') === 'Proyectos' ? 'Navegación principal' : 'Main navigation'}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a
              href="#hero"
              className="text-lg font-bold text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
            >
              Alejandro Durillo Vargas
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-sm text-neutral-400 hover:text-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
                >
                  {t(`nav.${link.key}`)}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-neutral-300 bg-neutral-800/50 rounded-lg border border-neutral-700 hover:bg-indigo-900/30 hover:text-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 min-h-[44px] min-w-[44px]"
                aria-label={t('language.label')}
                title={t('language.label')}
              >
                <span
                  className={`px-2 py-1 rounded ${language === 'es' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  {t('language.es')}
                </span>
                <span className="text-neutral-600">/</span>
                <span
                  className={`px-2 py-1 rounded ${language === 'en' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  {t('language.en')}
                </span>
              </button>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
              onClick={toggleMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? (t('nav.projects') === 'Proyectos' ? 'Cerrar menú' : 'Close menu') : (t('nav.projects') === 'Proyectos' ? 'Abrir menú' : 'Open menu')}
            >
              <svg
                className="w-5 h-5 text-neutral-100"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className="md:hidden fixed inset-0 z-40 flex flex-col items-center justify-start pt-20 px-4 bg-black/60 backdrop-blur-sm"
          onClick={closeMenu}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.projects') === 'Proyectos' ? 'Menú de navegación' : 'Navigation menu'}
        >
          <div className="w-full max-w-sm flex flex-col gap-4" onClick={e => e.stopPropagation()}>
            {navLinks.map(link => (
              <a
                key={link.key}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center justify-between px-5 py-4 rounded-xl bg-neutral-800/80 text-neutral-100 font-medium transition-colors hover:bg-neutral-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 min-h-[44px]"
              >
                <span>{t(`nav.${link.key}`)}</span>
              </a>
            ))}
            <div className="flex items-center justify-center gap-4 px-5 py-2">
              <span className="text-sm text-neutral-400">{t('language.label')}</span>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-neutral-300 bg-neutral-800/50 rounded-lg border border-neutral-700 hover:bg-indigo-900/30 hover:text-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-neutral-900 min-h-[44px] min-w-[44px]"
                aria-label={t('language.label')}
              >
                <span
                  className={`px-2 py-1 rounded ${language === 'es' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  {t('language.es')}
                </span>
                <span className="text-neutral-600">/</span>
                <span
                  className={`px-2 py-1 rounded ${language === 'en' ? 'bg-indigo-600 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  {t('language.en')}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
