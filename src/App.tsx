import { useEffect, useState } from 'react';
import { DICTIONARY, type Lang } from './data/i18n';
import type { ProjectCase } from './data/projects';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { LegalModal, type LegalDocType } from './components/LegalModal';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('vatcik_lang');
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    // Ignore storage read restrictions
  }
  return 'ru';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeProject, setActiveProject] = useState<ProjectCase | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const t = DICTIONARY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('vatcik_lang', lang);
    } catch {
      // Ignore storage write restrictions
    }
  }, [lang]);

  const handleDiscussProject = () => {
    const quizEl = document.getElementById('quiz');
    if (quizEl) {
      quizEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header lang={lang} onChangeLang={setLang} t={t} />

      <main>
        <Hero t={t} />
        <ProjectShowcase lang={lang} t={t} onSelectProject={setActiveProject} />
        <AboutSection t={t} />
        <ContactSection t={t} onOpenLegal={setLegalDoc} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <span>
              {t.footer.rights} · {t.footer.builtBy}
            </span>

            <div className="footer-links">
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => setLegalDoc('privacy')}
              >
                {t.legal.privacyLink}
              </button>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => setLegalDoc('terms')}
              >
                {t.legal.termsLink}
              </button>
              <a href="#top" className="footer-link-btn">
                ↑ {t.footer.backToTop}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        lang={lang}
        t={t}
        onClose={() => setActiveProject(null)}
        onDiscuss={handleDiscussProject}
      />

      <LegalModal docType={legalDoc} t={t} onClose={() => setLegalDoc(null)} />
    </>
  );
}

export default App;
