import { useEffect, useRef } from 'react';
import type { Dictionary, Lang } from '../data/i18n';
import type { ProjectCase } from '../data/projects';
import { sanitizeExternalUrl } from '../utils/security';

interface ProjectModalProps {
  project: ProjectCase | null;
  lang: Lang;
  t: Dictionary;
  onClose: () => void;
  onDiscuss: (projectTitle: string) => void;
}

export function ProjectModal({ project, lang, t, onClose, onDiscuss }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const safeUrl = project ? sanitizeExternalUrl(project.liveUrl) : null;

  return (
    <dialog
      ref={dialogRef}
      className="native-modal"
      aria-labelledby="project-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {project && (
        <>
          <div className="modal-header">
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
            <button type="button" className="modal-close-btn" onClick={onClose}>
              {t.cases.modal.close}
            </button>
          </div>

          <div className="modal-body">
            <div className="modal-block">
              <h4>{t.cases.modal.overview}</h4>
              <p>{project.overview[lang]}</p>
            </div>

            <div className="modal-block">
              <h4>{t.cases.modal.architecture}</h4>
              <p>{project.architecture[lang]}</p>
            </div>

            <div className="modal-block">
              <h4>{t.cases.modal.security}</h4>
              <p>{project.securityNotes[lang]}</p>
            </div>

            <div className="modal-block">
              <h4>{t.cases.modal.deliverables}</h4>
              <ul className="modal-list">
                {project.deliverables[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="case-actions">
              {safeUrl && (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-bordo"
                >
                  {t.cases.modal.openSite} ↗
                </a>
              )}
              <button
                type="button"
                className="btn btn-ghost-light"
                onClick={() => {
                  onClose();
                  onDiscuss(project.title);
                }}
              >
                {t.cases.modal.discussSimilar}
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
