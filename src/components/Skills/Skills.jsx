import { Code2, Layout, Server, Database, Wrench, Cpu } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import { SectionHeader } from '../common/SectionHeader';
import { Reveal } from '../common/Reveal';
import styles from './Skills.module.css';

const iconMap = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  'core-cs': Cpu,
};

export function Skills() {
  return (
    <section id="skills" className={`section ${styles.sectionAlt}`}>
      <div className="container">
        <SectionHeader
          eyebrow="TECHNICAL SKILLS"
          title="Languages, frameworks, and core computer science."
          subtitle="Structured across engineering layers — no fabricated proficiency bars or percentage ratings."
        />

        <div className={styles.grid}>
          {skillCategories.map((group, idx) => {
            const Icon = iconMap[group.id] || Code2;
            return (
              <Reveal key={group.id} delay={idx * 45} className={styles.card} as="article">
                <div className={styles.cardTop}>
                  <div className={styles.iconBox}>
                    <Icon size={17} aria-hidden="true" />
                  </div>
                  <span className={styles.index}>0{idx + 1}</span>
                </div>

                <h3 className={styles.title}>{group.title}</h3>

                <div className={styles.chips}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.chip}>
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
