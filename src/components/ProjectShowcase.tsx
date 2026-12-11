import type { Dictionary, Lang } from '../data/i18n';
import { VOLODIUM_CASE, type ProjectCase } from '../data/projects';
import { sanitizeExternalUrl } from '../utils/security';

interface ProjectShowcaseProps {
  lang: Lang;
  t: Dictionary;
  onSelectProject: (project: ProjectCase) => void;
}

export function ProjectShowcase({ lang, t, onSelectProject }: ProjectShowcaseProps) {
  const safeLiveUrl = sanitizeExternalUrl(VOLODIUM_CASE.liveUrl);

  return (
    <section id="cases" className="cases-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">volodiumparfum.ru</div>
          <h2 className="section-title">{t.cases.sectionTitle}</h2>
          <p className="section-lead">{t.cases.sectionLead}</p>
        </div>

        <article className="case-hero-card">
          <div className="case-hero-top">
            <div>
              <div className="case-meta-row">
                <span className="case-badge">{VOLODIUM_CASE.client[lang]}</span>
                <span className="case-period">E-Commerce · Production</span>
              </div>

              <h3 className="case-title">{VOLODIUM_CASE.title}</h3>
              <p className="case-subtitle">{VOLODIUM_CASE.subtitle[lang]}</p>
              <p className="case-summary">{VOLODIUM_CASE.overview[lang]}</p>

              <div className="case-stack-row">
                {VOLODIUM_CASE.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="case-actions">
                <button
                  type="button"
                  className="btn btn-bordo"
                  onClick={() => onSelectProject(VOLODIUM_CASE)}
                >
                  {t.cases.inspectButton}
                </button>
                {safeLiveUrl && (
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost-light"
                  >
                    {t.cases.visitLive} ↗
                  </a>
                )}
              </div>
            </div>

            <div className="case-visual-panel">
              <div className="case-visual-header">
                <span>VOLODIUM PARFUM · BOUTIQUE</span>
                <span>#812020 · Limestone</span>
              </div>

              <div className="case-metrics-grid">
                <div className="case-metric-box">
                  <div className="case-metric-val">7+</div>
                  <div className="case-metric-lbl">
                    {lang === 'ru' ? 'страниц и сервисов' : 'pages & services'}
                  </div>
                </div>
                <div className="case-metric-box">
                  <div className="case-metric-val">3 ml+</div>
                  <div className="case-metric-lbl">
                    {lang === 'ru' ? 'отливанты и флаконы' : 'decants & bottles'}
                  </div>
                </div>
                <div className="case-metric-box">
                  <div className="case-metric-val">OTP</div>
                  <div className="case-metric-lbl">
                    {lang === 'ru' ? 'защита заказа + 152-ФЗ' : 'verified checkout'}
                  </div>
                </div>
              </div>

              <div className="case-promo-strip">
                <span>
                  {lang === 'ru'
                    ? 'Трекер бесплатной доставки СДЭК от 5 000 ₽'
                    : 'Free CDEK shipping progress bar from 5 000 ₽'}
                </span>
                <strong>СТАРТ</strong>
              </div>
            </div>
          </div>
        </article>

        <div className="modules-grid">
          {VOLODIUM_CASE.modules.map((mod) => (
            <div key={mod.id} className="module-card">
              <div>
                <span className="module-tag">{mod.tag[lang]}</span>
                <h4 className="module-title">{mod.title[lang]}</h4>
                <p className="module-desc">{mod.desc[lang]}</p>
              </div>
              <div className="module-footer">{mod.badge}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
