import { timeline } from '../../data/experience';
import { SectionHeader } from '../common/SectionHeader';
import { Reveal } from '../common/Reveal';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <section id="journey" className={`section ${styles.sectionAlt}`}>
      <div className="container">
        <SectionHeader
          eyebrow="JOURNEY"
          title="Academic path, builds, and continuous learning."
          subtitle="Currently building my technical portfolio and pursuing software engineering opportunities — no fabricated internships, employment, or awards."
        />

        <div className={styles.timeline}>
          {timeline.map((entry, idx) => (
            <Reveal
              key={entry.id}
              delay={idx * 45}
              className={styles.row}
              as="article"
            >
              <div className={styles.railCol} aria-hidden="true">
                <span className={styles.dot} />
                {idx < timeline.length - 1 && <span className={styles.rail} />}
              </div>

              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.typeBadge}>{entry.type}</span>
                  <span className={styles.period}>{entry.period}</span>
                </div>
                <h3 className={styles.title}>{entry.title}</h3>
                <p className={styles.org}>{entry.organization}</p>
                <p className={styles.description}>{entry.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
