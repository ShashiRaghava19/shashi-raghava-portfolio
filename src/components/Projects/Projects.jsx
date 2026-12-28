import { useMemo, useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { projects, projectFilters } from '../../data/projects';
import { SectionHeader } from '../common/SectionHeader';
import { Reveal } from '../common/Reveal';
import { ProjectDiagram } from '../common/ProjectDiagram';
import { ProjectCaseStudyModal } from '../common/ProjectCaseStudyModal';
import styles from './Projects.module.css';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return projects;
    return projects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  const featuredInView = useMemo(
    () => filteredProjects.find((p) => p.featured) || null,
    [filteredProjects]
  );

  const otherInView = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects]
  );

  const filterCounts = useMemo(() => {
    const counts = { 'All Projects': projects.length };
    for (const filter of projectFilters) {
      if (filter === 'All Projects') continue;
      counts[filter] = projects.filter((p) => p.categories.includes(filter)).length;
    }
    return counts;
  }, []);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className={styles.headerRow}>
          <SectionHeader
            eyebrow="SELECTED WORK"
            title="Engineering case studies."
            subtitle="Structured by problem, approach, and implementation — with verified source and deployment links."
          />

          <div
            className={styles.filters}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterBtn} ${isActive ? styles.filterActive : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  <span>{filter}</span>
                  <span className={styles.filterCount}>{filterCounts[filter] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className={styles.emptyState}>
            <p>
              No projects are currently tagged under <strong>{activeFilter}</strong>.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setActiveFilter('All Projects')}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className={styles.caseStudies}>
            {/* Featured Case Study Layout (CareerLens AI) */}
            {featuredInView && (
              <Reveal className={styles.featuredCase} as="article">
                <div className={styles.featuredMetaBar}>
                  <span className={styles.caseIndex}>{featuredInView.index}</span>
                  <span className={styles.caseCategory}>{featuredInView.categoryLabel}</span>
                </div>

                <div className={styles.featuredGrid}>
                  <div className={styles.featuredContent}>
                    <h3 className={styles.featuredTitle}>{featuredInView.title}</h3>
                    <p className={styles.featuredSubtitle}>{featuredInView.subtitle}</p>
                    <p className={styles.summary}>{featuredInView.summary}</p>

                    <dl className={styles.specList}>
                      <div className={styles.specRow}>
                        <dt>Problem</dt>
                        <dd>{featuredInView.problem}</dd>
                      </div>
                      <div className={styles.specRow}>
                        <dt>Approach</dt>
                        <dd>{featuredInView.approach}</dd>
                      </div>
                      <div className={styles.specRow}>
                        <dt>Implementation</dt>
                        <dd>{featuredInView.implementation}</dd>
                      </div>
                    </dl>

                    <div className={styles.stackRow}>
                      {featuredInView.technologies.map((tech) => (
                        <span key={tech} className={styles.stackItem}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className={styles.actions}>
                      {featuredInView.liveUrl && (
                        <a
                          href={featuredInView.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {featuredInView.githubUrl && (
                        <a
                          href={featuredInView.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <Github size={14} />
                          <span>GitHub</span>
                        </a>
                      )}
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setSelectedProject(featuredInView)}
                      >
                        <span>Case Study</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>

                  <div className={styles.featuredPreview}>
                    <ProjectDiagram
                      type={featuredInView.previewType}
                      title={featuredInView.title}
                      screenshotUrl={featuredInView.screenshotUrl}
                    />
                  </div>
                </div>
              </Reveal>
            )}

            {/* Asymmetric Editorial Case-Study Rows for Other Projects */}
            {otherInView.map((project, idx) => (
              <Reveal
                key={project.id}
                delay={idx * 60}
                className={styles.caseRow}
                as="article"
              >
                <div className={styles.caseRowInfo}>
                  <div className={styles.rowMeta}>
                    <span className={styles.caseIndex}>{project.index}</span>
                    <span className={styles.caseCategory}>{project.categoryLabel}</span>
                  </div>

                  <h3 className={styles.rowTitle}>{project.title}</h3>
                  <p className={styles.rowSubtitle}>{project.subtitle}</p>
                  <p className={styles.summary}>{project.summary}</p>

                  <dl className={styles.compactSpecs}>
                    <div>
                      <dt>Problem</dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt>Approach</dt>
                      <dd>{project.approach}</dd>
                    </div>
                  </dl>

                  <div className={styles.stackRow}>
                    {project.technologies.map((tech) => (
                      <span key={tech} className={styles.stackItem}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={styles.actions}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight size={14} />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </a>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <Github size={14} />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className={styles.repoPending}>Repository link pending</span>
                    )}
                  </div>
                </div>

                <div className={styles.caseRowPreview}>
                  <ProjectDiagram
                    type={project.previewType}
                    title={project.title}
                    screenshotUrl={project.screenshotUrl}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
