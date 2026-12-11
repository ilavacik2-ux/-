import type { Dictionary } from '../data/i18n';
import { HeroBackdrop } from './HeroBackdrop';

interface HeroProps {
  t: Dictionary;
}

export function Hero({ t }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <img
          src="/images/ilya-isaac.jpg"
          alt=""
          className="hero-bg-img"
          fetchPriority="high"
        />
        <HeroBackdrop />
      </div>

      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <svg className="hero-badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
              </svg>
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="hero-title">
              {t.hero.line1Before}
              <em className="hero-em">{t.hero.line1Em}</em>
              <br />
              {t.hero.line2}
            </h1>

            <p className="hero-lede">{t.hero.lede}</p>

            <div className="hero-cta-row">
              <a href="#quiz" className="btn btn-ivory">
                {t.hero.ctaPrimary}
              </a>
              <a href="#cases" className="btn btn-ghost-dark">
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="hero-stats">
              {t.hero.stats.map((stat, index) => (
                <div key={index} className="hero-stat-item">
                  <span className="hero-stat-dot" aria-hidden="true" />
                  <span>{stat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <img
              src="/images/ilya-isaac.jpg"
              alt="Илья Вацик · @Vatcik_Ilyu"
              className="hero-portrait-img"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-portrait-scrim" aria-hidden="true" />
            <div className="hero-portrait-footer">
              <span>@Vatcik_Ilyu</span>
              <span>Санкт-Петербург</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
