import { useRef, useState } from 'react';
import type { Dictionary } from '../data/i18n';
import type { LegalDocType } from './LegalModal';
import {
  checkSubmissionGuard,
  isValidContact,
  markSubmissionTimestamp,
  sanitizeExternalUrl,
  sanitizePlainText,
} from '../utils/security';

interface ContactSectionProps {
  t: Dictionary;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

const TOTAL_STEPS = 4;

export function ContactSection({ t, onOpenLegal }: ContactSectionProps) {
  const [step, setStep] = useState(1);

  const [formatId, setFormatId] = useState(t.quiz.step1Options[0]?.id ?? 'shop');
  const [goalId, setGoalId] = useState(t.quiz.step2Options[0]?.id ?? 'sales');
  const [styleId, setStyleId] = useState(t.quiz.step2Styles[0]?.id ?? 'boutique');
  const [timelineId, setTimelineId] = useState(t.quiz.step3Timelines[1]?.id ?? 'standard');
  const [assetsId, setAssetsId] = useState(t.quiz.step3Assets[0]?.id ?? 'all');

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [copiedBrief, setCopiedBrief] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);
  const openedAtRef = useRef<number>(Date.now());

  const findLabel = (items: Array<{ id: string; label: string }>, id: string) =>
    items.find((i) => i.id === id)?.label ?? items[0]?.label ?? '';

  const formatLabel = findLabel(t.quiz.step1Options, formatId);
  const goalLabel = findLabel(t.quiz.step2Options, goalId);
  const styleLabel = findLabel(t.quiz.step2Styles, styleId);
  const timelineLabel = findLabel(t.quiz.step3Timelines, timelineId);
  const assetsLabel = findLabel(t.quiz.step3Assets, assetsId);

  const goToStep = (nextStep: number) => {
    setFeedback(null);
    setStep(Math.max(1, Math.min(TOTAL_STEPS, nextStep)));
  };

  const handleNext = () => {
    if (step === 1 && !formatId) {
      setFeedback({ kind: 'error', text: t.quiz.validationStep1 });
      return;
    }
    if (step === 2 && !goalId) {
      setFeedback({ kind: 'error', text: t.quiz.validationStep2 });
      return;
    }
    goToStep(step + 1);
  };

  const buildSanitizedBrief = () => {
    const cleanName = sanitizePlainText(name, 80);
    const cleanContact = sanitizePlainText(contact, 100);
    const cleanRef = sanitizePlainText(reference, 180);
    const cleanNotes = sanitizePlainText(notes, 600);

    const lines = [
      'Анкета с сайта Vatcik_Ilyu',
      `${t.quiz.summaryLabels.format}: ${sanitizePlainText(formatLabel, 80)}`,
      `${t.quiz.summaryLabels.goal}: ${sanitizePlainText(goalLabel, 80)}`,
      `${t.quiz.summaryLabels.style}: ${sanitizePlainText(styleLabel, 80)}`,
      `${t.quiz.summaryLabels.timeline}: ${sanitizePlainText(timelineLabel, 80)}`,
      `${t.quiz.summaryLabels.assets}: ${sanitizePlainText(assetsLabel, 100)}`,
      `${t.quiz.summaryLabels.name}: ${cleanName || '—'}`,
      `${t.quiz.summaryLabels.contact}: ${cleanContact || '—'}`,
    ];

    if (cleanRef) {
      lines.push(`${t.quiz.summaryLabels.reference}: ${cleanRef}`);
    }
    if (cleanNotes) {
      lines.push(`${t.quiz.summaryLabels.notes}: ${cleanNotes}`);
    }

    return {
      cleanName,
      cleanContact,
      formatted: lines.join('\n'),
    };
  };

  const validateAndGuard = () => {
    const cleanName = sanitizePlainText(name, 80);
    const cleanContact = sanitizePlainText(contact, 100);

    if (cleanName.length < 2) {
      setFeedback({ kind: 'error', text: t.quiz.validationName });
      return null;
    }

    if (!isValidContact(cleanContact)) {
      setFeedback({ kind: 'error', text: t.quiz.validationContact });
      return null;
    }

    if (!consent) {
      setFeedback({ kind: 'error', text: t.quiz.validationConsent });
      return null;
    }

    const guard = checkSubmissionGuard(honeypot, openedAtRef.current);
    if (!guard.allowed) {
      if (guard.reason === 'too_fast') {
        setFeedback({ kind: 'error', text: t.quiz.guardTooFast });
      } else if (guard.reason === 'rate_limited') {
        setFeedback({ kind: 'error', text: t.quiz.guardRateLimited });
      } else {
        setFeedback({ kind: 'error', text: t.quiz.validationContact });
      }
      return null;
    }

    return buildSanitizedBrief();
  };

  const handleSubmitTelegram = () => {
    const brief = validateAndGuard();
    if (!brief) return;

    const tgUrl = sanitizeExternalUrl(
      `https://t.me/Vatcik_Ilyu?text=${encodeURIComponent(brief.formatted)}`
    );
    markSubmissionTimestamp();
    setFeedback({ kind: 'success', text: t.quiz.guardSuccess });

    if (tgUrl) {
      window.open(tgUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyBrief = async () => {
    const brief = buildSanitizedBrief();
    try {
      await navigator.clipboard.writeText(brief.formatted);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  const progressPct = (step / TOTAL_STEPS) * 100;
  const briefPreview = buildSanitizedBrief().formatted;

  return (
    <section id="quiz" className="quiz-section">
      <div className="container">
        <div className="quiz-shell">
          <div>
            <div className="quiz-eyebrow">Telegram Brief · 152-ФЗ</div>
            <h2 className="quiz-title">
              {t.quiz.headlineBefore}
              <em className="hero-em">{t.quiz.headlineEm}</em>
            </h2>
            <p className="quiz-lead">{t.quiz.lead}</p>

            <a
              href="https://t.me/Vatcik_Ilyu"
              target="_blank"
              rel="noopener noreferrer"
              className="quiz-direct-box"
            >
              <span>{t.quiz.directTitle}:</span>
              <strong>{t.quiz.telegramLabel} ↗</strong>
            </a>
          </div>

          <div className="quiz-card">
            <div className="quiz-progress-row">
              <span>
                {t.quiz.stepOf
                  .replace('{current}', String(step))
                  .replace('{total}', String(TOTAL_STEPS))}
              </span>
              <span>{Math.round(progressPct)}%</span>
            </div>

            <div className="quiz-progress-track">
              <div className="quiz-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="quiz-honeypot"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />

            {step === 1 && (
              <div>
                <h3 className="quiz-question">{t.quiz.step1Title}</h3>
                <div className="quiz-options-grid">
                  {t.quiz.step1Options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="quiz-option-btn"
                      aria-pressed={formatId === opt.id}
                      onClick={() => setFormatId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="quiz-question">{t.quiz.step2Title}</h3>
                <div className="quiz-options-grid">
                  {t.quiz.step2Options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="quiz-option-btn"
                      aria-pressed={goalId === opt.id}
                      onClick={() => setGoalId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <h4 className="quiz-label" style={{ marginBottom: 10 }}>
                  {t.quiz.step2StyleLabel}
                </h4>
                <div className="quiz-options-grid">
                  {t.quiz.step2Styles.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="quiz-option-btn"
                      aria-pressed={styleId === opt.id}
                      onClick={() => setStyleId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="quiz-question">{t.quiz.step3Title}</h3>

                <h4 className="quiz-label" style={{ marginBottom: 10 }}>
                  {t.quiz.step3TimelineLabel}
                </h4>
                <div className="quiz-options-grid">
                  {t.quiz.step3Timelines.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="quiz-option-btn"
                      aria-pressed={timelineId === opt.id}
                      onClick={() => setTimelineId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <h4 className="quiz-label" style={{ marginBottom: 10 }}>
                  {t.quiz.step3AssetsLabel}
                </h4>
                <div className="quiz-options-grid">
                  {t.quiz.step3Assets.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="quiz-option-btn"
                      aria-pressed={assetsId === opt.id}
                      onClick={() => setAssetsId(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="quiz-question">{t.quiz.step4Title}</h3>

                <div className="quiz-fields">
                  <label className="quiz-label">
                    <span>{t.quiz.nameLabel}</span>
                    <input
                      type="text"
                      className="quiz-input"
                      placeholder={t.quiz.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={80}
                    />
                  </label>

                  <label className="quiz-label">
                    <span>{t.quiz.contactLabel}</span>
                    <input
                      type="text"
                      className="quiz-input"
                      placeholder={t.quiz.contactPlaceholder}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      maxLength={100}
                    />
                  </label>

                  <label className="quiz-label">
                    <span>{t.quiz.refLabel}</span>
                    <input
                      type="text"
                      className="quiz-input"
                      placeholder={t.quiz.refPlaceholder}
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      maxLength={180}
                    />
                  </label>

                  <label className="quiz-label">
                    <span>{t.quiz.notesLabel}</span>
                    <textarea
                      className="quiz-textarea"
                      placeholder={t.quiz.notesPlaceholder}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      maxLength={600}
                    />
                  </label>
                </div>

                <label className="quiz-consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    {t.quiz.consentBefore}
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={() => onOpenLegal('privacy')}
                    >
                      {t.quiz.consentPrivacyLink}
                    </button>
                    {t.quiz.consentAnd}
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={() => onOpenLegal('terms')}
                    >
                      {t.quiz.consentTermsLink}
                    </button>
                  </span>
                </label>

                <pre className="quiz-summary-pre">{briefPreview}</pre>
              </div>
            )}

            {feedback && (
              <div
                className={feedback.kind === 'error' ? 'quiz-error' : 'quiz-success-box'}
                role="status"
              >
                {feedback.kind === 'success' ? (
                  <p className="quiz-success-title">{feedback.text}</p>
                ) : (
                  feedback.text
                )}
              </div>
            )}

            <div className="quiz-nav-row">
              {step > 1 ? (
                <button
                  type="button"
                  className="btn btn-ghost-dark btn-sm"
                  onClick={() => goToStep(step - 1)}
                >
                  ← {t.quiz.back}
                </button>
              ) : (
                <span />
              )}

              {step < TOTAL_STEPS ? (
                <button type="button" className="btn btn-ivory" onClick={handleNext}>
                  {t.quiz.next} →
                </button>
              ) : (
                <div className="case-actions">
                  <button
                    type="button"
                    className="btn btn-ghost-dark btn-sm"
                    onClick={handleCopyBrief}
                  >
                    {copiedBrief ? t.quiz.briefCopied : t.quiz.copyBrief}
                  </button>
                  <button type="button" className="btn btn-ivory" onClick={handleSubmitTelegram}>
                    {t.quiz.submitTelegram} ↗
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
