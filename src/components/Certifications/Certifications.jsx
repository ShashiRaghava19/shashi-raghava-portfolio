import { Award, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { SectionHeader } from '../common/SectionHeader';
import { Reveal } from '../common/Reveal';
import styles from './Certifications.module.css';

export function Certifications() {
  return (
    <section id="credentials" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="CERTIFICATIONS"
          title="Coursework & technical credentials."
          subtitle="Listed below are completed courses and specializations. Each item remains marked pending verification until its certificate file or credential URL is attached."
        />

        <div className={styles.grid}>
          {certifications.map((cert, idx) => {
            const hasProof = Boolean(cert.verified && (cert.credentialUrl || cert.certificateFile));
            const proofHref = cert.credentialUrl || cert.certificateFile;

            return (
              <Reveal key={cert.id} delay={idx * 35} className={styles.card} as="article">
                <div className={styles.cardTop}>
                  <span className={styles.category}>{cert.category}</span>
                  {hasProof ? (
                    <span className={styles.verifiedBadge}>
                      <CheckCircle2 size={12} aria-hidden="true" />
                      <span>Verified</span>
                    </span>
                  ) : (
                    <span className={styles.pendingBadge}>
                      <Clock size={12} aria-hidden="true" />
                      <span>Pending Verification</span>
                    </span>
                  )}
                </div>

                <div className={styles.cardBody}>
                  <span className={styles.iconBox}>
                    <Award size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className={styles.title}>{cert.title}</h3>
                    <p className={styles.issuer}>{cert.issuer}</p>
                  </div>
                </div>

                {hasProof && (
                  <a
                    href={proofHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.verifiedLink}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
