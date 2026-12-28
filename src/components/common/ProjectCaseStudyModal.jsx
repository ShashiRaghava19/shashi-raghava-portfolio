import { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { ProjectDiagram } from './ProjectDiagram';
import styles from './ProjectCaseStudyModal.module.css';

export function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <header className={styles.header}>
          <div className={styles.headerMeta}>
            <span className={styles.indexBadge}>{project.index}</span>
            <span className={styles.category}>{project.categoryLabel}</span>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
          <h3 id="case-study-title" className={styles.title}>
            {project.title}
          </h3>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </header>

        <div className={styles.body}>
          <div className={styles.diagramBox}>
            <ProjectDiagram
              type={project.previewType}
              title={project.title}
              screenshotUrl={project.screenshotUrl}
            />
          </div>

          <div className={styles.twoCol}>
            <section className={styles.block}>
              <h4 className={styles.blockTitle}>Problem</h4>
              <p className={styles.blockText}>{project.problem}</p>
            </section>
            <section className={styles.block}>
              <h4 className={styles.blockTitle}>Approach</h4>
              <p className={styles.blockText}>{project.approach}</p>
            </section>
          </div>

          <section className={styles.blockHighlight}>
            <h4 className={styles.blockTitle}>Implementation</h4>
            <p className={styles.blockText}>{project.implementation}</p>
          </section>

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>Key Capabilities</h4>
            <ul className={styles.list}>
              {project.features.map((feat) => (
                <li key={feat}>
                  <CheckCircle2 size={14} className={styles.listIcon} aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>Technology Stack</h4>
            <div className={styles.tags}>
              {project.technologies.map((tech) => (
                <span key={tech} className={styles.tag}>
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerLinks}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Github size={15} /> GitHub Repository
              </a>
            ) : (
              <span className={styles.pendingNote}>Repository link not published yet</span>
            )}
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
