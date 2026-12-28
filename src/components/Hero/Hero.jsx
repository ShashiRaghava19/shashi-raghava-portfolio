import { ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../../data/profile';
import styles from './Hero.module.css';

export function Hero() {
  const hasResume = Boolean(profile.resumeUrl);

  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.layout}>
          {/* Left editorial column */}
          <div className={styles.content}>
            <p className={styles.introLabel}>HELLO, I&apos;M</p>

            <h1 className={styles.name}>{profile.name}</h1>

            <p className={styles.designation}>{profile.roleLabel}</p>

            <h2 className={styles.headline}>{profile.heroHeadline}</h2>

            <p className={styles.description}>{profile.heroDescription}</p>

            <div className={styles.actions}>
              <a href="#work" className="btn btn-primary">
                <span>View Selected Work</span>
                <ArrowUpRight size={15} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                <span>Get in Touch</span>
              </a>

              {hasResume ? (
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="btn btn-ghost"
                >
                  <Download size={14} />
                  <span>Resume</span>
                </a>
              ) : (
                <span
                  className={styles.resumePending}
                  title="Upload your PDF to public/assets/ and set resumeUrl in src/data/profile.js"
                >
                  Resume (PDF pending)
                </span>
              )}
            </div>
          </div>

          {/* Right profile frame */}
          <aside className={styles.profileCol} aria-label="Profile monogram">
            <div className={styles.frame}>
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  className={styles.photo}
                />
              ) : (
                <div className={styles.monogramSurface}>
                  <span className={styles.monogramLetters}>{profile.shortName}</span>
                  <div className={styles.monogramCaption}>
                    <span>{profile.academic.degreeShort}</span>
                    <span className={styles.sep}>·</span>
                    <span>{profile.academic.university}</span>
                  </div>
                </div>
              )}

              <div className={styles.frameFooter}>
                <span>Class of {profile.academic.graduationYear}</span>
                <span>CGPA {profile.academic.cgpa}</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Minimal typographic technology strip */}
        <div className={styles.techStrip} aria-label="Core technologies">
          <span className={styles.stripLabel}>Core Stack</span>
          <div className={styles.stripItems}>
            {profile.heroTechStrip.map((tech, index) => (
              <span key={tech} className={styles.stripItem}>
                {tech}
                {index < profile.heroTechStrip.length - 1 && (
                  <span className={styles.slash} aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
