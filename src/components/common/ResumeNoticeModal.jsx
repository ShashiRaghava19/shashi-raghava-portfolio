import { useEffect } from 'react';
import { FileText, X, FolderOpen } from 'lucide-react';
import { profile } from '../../data/profile';
import styles from './ResumeNoticeModal.module.css';

export function ResumeNoticeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div className={styles.iconWrap}>
          <FileText size={22} />
        </div>

        <h3 id="resume-modal-title" className={styles.title}>
          Resume PDF Pending Upload
        </h3>
        <p className={styles.body}>
          A placeholder download is intentionally disabled so no fake resume file is served.
          Once Shashi&apos;s resume PDF is added, this button will trigger a direct download.
        </p>

        <div className={styles.codeBox}>
          <div className={styles.codeLabel}>
            <FolderOpen size={14} />
            <span>How to attach your resume</span>
          </div>
          <ol className={styles.steps}>
            <li>
              Save your PDF to <code>public/assets/{profile.resumeFileName}</code>
            </li>
            <li>
              In <code>src/data/profile.js</code>, set{' '}
              <code>resumeUrl: &apos;/assets/{profile.resumeFileName}&apos;</code>
            </li>
            <li>Rebuild and deploy — every Download Resume button updates automatically.</li>
          </ol>
        </div>

        <div className={styles.actions}>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            View LinkedIn Profile
          </a>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
