import { useEffect, useState } from 'react';
import type { Dictionary, Lang } from '../data/i18n';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (next: Lang) => void;
  t: Dictionary;
}

export function Header({ lang, onChangeLang, t }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const mq = window.matchMedia('(min-width: 901px)');
    const onResize = () => {
      if (mq.matches) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onResize);
    };
  }, []);

  const navItems = [
    { href: '#cases', label: t.nav.cases },
    { href: '#about', label: t.nav.about },
    { href: '#quiz', label: t.nav.quiz },
  ];

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <a href="#top" className="brand-mark" aria-label="Vatcik_Ilyu">
            <span className="brand-dot" aria-hidden="true" />
            <span>Vatcik_Ilyu</span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language switcher">
              <button
                type="button"
                className="lang-btn"
                aria-pressed={lang === 'ru'}
                onClick={() => onChangeLang('ru')}
              >
                RU
              </button>
              <button
                type="button"
                className="lang-btn"
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
            </div>

            <a href="#quiz" className="btn btn-ivory btn-sm header-cta-desktop">
              {t.nav.headerCta}
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          <nav className="mobile-drawer-links" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#quiz" className="btn btn-ivory btn-sm" onClick={() => setMenuOpen(false)}>
              {t.nav.headerCta}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
