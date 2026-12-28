import { ExternalLink, Trophy } from 'lucide-react';
import { achievements, verifiedHighlights } from '../../data/achievements';
import { SectionHeader } from '../common/SectionHeader';
import { Reveal } from '../common/Reveal';
import styles from './Achievements.module.css';

export function Achievements() {
  return (
    <section id="achievements" className={`section ${styles.sectionAlt}`}>
      <div className="container">
        <SectionHeader
          eyebrow="ACHIEVEMENTS & SNAPSHOT"
          title="Verified academic metrics & recognitions."
          subtitle="Strictly factual milestones and verified figures — configurable anytime in src/data/achievements.js."
        />

        {/* 4-column verified snapshot strip */}
        <Reveal className={styles.statsGrid}>
          {verifiedHighlights.map((item) => (
            <div key={item.id} className={styles.statCard}>
              <div className={styles.statValue}>
                {item.value}
                {item.suffix}
              </div>
              <div className={styles.statLabel}>{item.label}</div>
              <div className={styles.statDetail}>{item.detail}</div>
            </div>
          ))}
        </Reveal>

        {achievements.length > 0 ? (
          <div className={styles.list}>
            {achievements.map((item) => (
              <Reveal key={item.id} className={styles.card} as="article">
                <div className={styles.cardTop}>
                  <span className={styles.badge}>{item.category}</span>
                  <span className={styles.date}>{item.date}</span>
                </div>
                <div className={styles.cardHead}>
                  <Trophy size={17} className={styles.trophy} aria-hidden="true" />
                  <div>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.issuer}>{item.issuer}</p>
                  </div>
                </div>
                {item.description && <p className={styles.desc}>{item.description}</p>}
                {item.proofUrl && (
                  <a
                    href={item.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.proofLink}
                  >
                    <span>View proof</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className={styles.emptyCard}>
            <span className={styles.emptyBadge}>Registry Ready</span>
            <p className={styles.emptyText}>
              No awards, hackathon ranks, or competitive programming ratings are fabricated here.
              Verified achievements can be added anytime in{' '}
              <code>src/data/achievements.js</code>.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
