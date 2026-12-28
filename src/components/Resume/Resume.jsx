import { Download, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../common/Reveal';
import styles from './Resume.module.css';

export function Resume({ onResumeClick }) {
  const hasResume = Boolean(profile.resumeUrl);

  return (
    <section id="resume" className="section section--subtle">
      <div className="container">
        <Reveal className={styles.banner}>
          <div className={styles.content}>
            <span className={styles.eyebrow}>Resume &amp; Profile</span>
            <h2 className={styles.title}>Interested in working together?</h2>
            <p className={styles.description}>
              Explore my technical background, academic journey, and projects.
            </p>

            <div className={styles.statusRow}>
              {hasResume ? (
                <span className={styles.readyStatus}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>PDF Resume Ready ({profile.resumeFileName})</span>
                </span>
              ) : (
                <span className={styles.pendingStatus}>
                  <FileText size={14} aria-hidden="true" />
                  <span>
                    Resume PDF not uploaded yet — configure <code>resumeUrl</code> in{' '}
                    <code>src/data/profile.js</code>
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className={styles.actions}>
            {hasResume ? (
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-primary"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            ) : (
              <button type="button" onClick={onResumeClick} className="btn btn-primary">
                <Download size={16} />
                <span>Download Resume</span>
              </button>
            )}

            <a href="#contact" className="btn btn-secondary">
              <span>Get in Touch</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
