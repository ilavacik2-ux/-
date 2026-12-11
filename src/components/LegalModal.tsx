import { useEffect, useRef } from 'react';
import type { Dictionary } from '../data/i18n';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  t: Dictionary;
  onClose: () => void;
}

export function LegalModal({ docType, t, onClose }: LegalModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (docType) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [docType]);

  const title = docType === 'terms' ? t.legal.termsTitle : t.legal.privacyTitle;
  const paragraphs = docType === 'terms' ? t.legal.termsBody : t.legal.privacyBody;

  return (
    <dialog
      ref={dialogRef}
      className="native-modal"
      aria-labelledby="legal-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {docType && (
        <>
          <div className="modal-header">
            <h3 id="legal-modal-title" className="modal-title">
              {title}
            </h3>
            <button type="button" className="modal-close-btn" onClick={onClose}>
              {t.legal.close}
            </button>
          </div>
          <div className="modal-body">
            <div className="legal-paragraphs">
              {paragraphs.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
