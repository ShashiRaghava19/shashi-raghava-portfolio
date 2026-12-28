import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../../data/profile';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <span className={styles.name}>{profile.name}</span>
            <span className={styles.sep} aria-hidden="true">
              ·
            </span>
            <span className={styles.meta}>
              {profile.academic.degreeShort}, {profile.academic.university}
            </span>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className={styles.link}>
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#home" className={styles.topLink} aria-label="Back to top">
            <span>Top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.bottom}>
          <span>
            &copy; {year} {profile.name} ·{' '}
            <a href={`mailto:${profile.email}`} className={styles.emailLink}>
              {profile.email}
            </a>
          </span>
          <span>Built with React &amp; Vite</span>
        </div>
      </div>
    </footer>
  );
}
