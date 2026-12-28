import { Code2, Layers, Cpu } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../common/Reveal';
import styles from './About.module.css';

const focusPillars = [
  {
    num: '01',
    icon: Code2,
    title: 'Software Engineering',
    text: 'Grounded in DSA, OOP, and clean modular design.',
  },
  {
    num: '02',
    icon: Layers,
    title: 'Full Stack & Backend',
    text: 'React frontends paired with FastAPI and Spring Boot services.',
  },
  {
    num: '03',
    icon: Cpu,
    title: 'AI / ML & Cloud',
    text: 'Scikit-learn workflows, Docker, and Kubernetes on GCP.',
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className={styles.layout}>
          {/* Left sticky Midnight Navy flagship card */}
          <Reveal className={styles.leftCol}>
            <span className={styles.eyebrow}>ABOUT ME</span>
            <h2 className={styles.heading}>
              Engineering fundamentals first, practical software always.
            </h2>

            <div className={styles.academicCard}>
              <div className={styles.academicHeader}>
                <span className={styles.academicBadge}>Academic Record</span>
                <strong className={styles.university}>{profile.academic.university}</strong>
              </div>

              <dl className={styles.academicList}>
                <div className={styles.academicRow}>
                  <dt>Program</dt>
                  <dd>{profile.academic.degree}</dd>
                </div>
                <div className={styles.academicRow}>
                  <dt>Expected Graduation</dt>
                  <dd>{profile.academic.graduation}</dd>
                </div>
                <div className={styles.academicRow}>
                  <dt>Current CGPA</dt>
                  <dd className={styles.cgpa}>{profile.academic.cgpa} / 10</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right elevated narrative + focus pillars */}
          <Reveal delay={80} className={styles.rightCol}>
            <div className={styles.narrativeCard}>
              <div className={styles.prose}>
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className={styles.interestsRow}>
                <span className={styles.interestsLabel}>Target Opportunities &amp; Interests</span>
                <div className={styles.interestChips}>
                  {profile.interests.map((item) => (
                    <span key={item} className={styles.interestChip}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.pillarsGrid}>
              {focusPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.num} className={styles.pillarCard}>
                    <div className={styles.pillarTop}>
                      <span className={styles.pillarIcon}>
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className={styles.pillarNum}>{pillar.num}</span>
                    </div>
                    <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                    <p className={styles.pillarText}>{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
