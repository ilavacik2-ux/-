import type { Dictionary } from '../data/i18n';

interface AboutSectionProps {
  t: Dictionary;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-top-grid">
          <div>
            <div className="section-eyebrow">{t.about.eyebrow}</div>
            <h2 className="about-headline">{t.about.headline}</h2>
            <div className="about-paragraphs">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-highlights">
            {t.about.highlights.map((item, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-value">{item.value}</div>
                <div className="highlight-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="skills-heading">{t.about.skillsTitle}</h3>
        <div className="skills-grid">
          {t.about.skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-num">0{index + 1}</div>
              <h4 className="skill-title">{skill.title}</h4>
              <p className="skill-desc">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
