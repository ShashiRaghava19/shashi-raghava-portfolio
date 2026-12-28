import styles from './ProjectDiagram.module.css';

/**
 * Clean CSS-based interface & architecture previews.
 * Renders an actual screenshot if `screenshotUrl` is provided;
 * otherwise renders a restrained, editorial CSS wireframe preview.
 */
export function ProjectDiagram({ type, title, screenshotUrl }) {
  if (screenshotUrl) {
    return (
      <div className={styles.frame}>
        <img
          src={screenshotUrl}
          alt={`${title} interface preview`}
          className={styles.screenshot}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={styles.frame} role="img" aria-label={`${title} interface preview`}>
      <div className={styles.topBar}>
        <span className={styles.barLabel}>
          {type === 'careerlens' && 'Interface Preview · CareerLens AI'}
          {type === 'microservices' && 'Service Topology · Spring Boot Pipeline'}
          {type === 'gke' && 'Cluster Routing · GKE Ingress & Gateway API'}
        </span>
      </div>

      <div className={styles.canvas}>
        {type === 'careerlens' && <CareerLensPreview />}
        {type === 'microservices' && <MicroservicesPreview />}
        {type === 'gke' && <GkePreview />}
      </div>
    </div>
  );
}

function CareerLensPreview() {
  return (
    <div className={styles.wireframe}>
      <div className={styles.wfHeader}>
        <div className={styles.wfTitleBlock}>
          <span className={styles.wfEyebrow}>Resume Evaluation Workflow</span>
          <strong className={styles.wfHeading}>CareerLens AI</strong>
        </div>
        <span className={styles.wfPill}>React + FastAPI</span>
      </div>

      <div className={styles.wfSteps}>
        <div className={styles.wfStep}>
          <span className={styles.wfNum}>01</span>
          <div>
            <strong>Resume Upload</strong>
            <p>Parse structured candidate profile</p>
          </div>
        </div>
        <div className={styles.wfStep}>
          <span className={styles.wfNum}>02</span>
          <div>
            <strong>Job Matching</strong>
            <p>Scikit-learn role alignment</p>
          </div>
        </div>
        <div className={styles.wfStep}>
          <span className={styles.wfNum}>03</span>
          <div>
            <strong>Skill Gap Analysis</strong>
            <p>Identify missing competencies</p>
          </div>
        </div>
        <div className={styles.wfStep}>
          <span className={styles.wfNum}>04</span>
          <div>
            <strong>Recommendations</strong>
            <p>Actionable career guidance</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MicroservicesPreview() {
  return (
    <div className={styles.topology}>
      <div className={styles.topoRow}>
        <div className={`${styles.topoBox} ${styles.topoAccent}`}>
          <span className={styles.topoTag}>Entry</span>
          <strong>API Gateway</strong>
          <span>JWT Auth &amp; Routing</span>
        </div>
        <div className={styles.topoBox}>
          <span className={styles.topoTag}>Registry</span>
          <strong>Eureka Server</strong>
          <span>Service Discovery</span>
        </div>
      </div>

      <div className={styles.topoDivider} aria-hidden="true" />

      <div className={styles.topoServices}>
        <div className={styles.topoMini}>
          <strong>Candidate Service</strong>
          <span>Spring Boot</span>
        </div>
        <div className={styles.topoMini}>
          <strong>Pipeline Service</strong>
          <span>Spring Boot</span>
        </div>
      </div>

      <div className={styles.topoFoot}>MySQL Persistence · Docker Containers</div>
    </div>
  );
}

function GkePreview() {
  return (
    <div className={styles.topology}>
      <div className={styles.topoBoxFull}>
        <span className={styles.topoTag}>External HTTP(S)</span>
        <strong>Ingress &amp; Gateway API</strong>
        <span>Traffic routing rules on Google Kubernetes Engine</span>
      </div>

      <div className={styles.topoDivider} aria-hidden="true" />

      <div className={styles.topoRow}>
        <div className={styles.topoBox}>
          <span className={styles.topoTag}>Discovery</span>
          <strong>K8s Services</strong>
          <span>Internal routing</span>
        </div>
        <div className={styles.topoBox}>
          <span className={styles.topoTag}>Compute</span>
          <strong>GKE Workloads</strong>
          <span>Container pods</span>
        </div>
      </div>

      <div className={styles.topoFoot}>Google Cloud Platform · Kubernetes Networking</div>
    </div>
  );
}
