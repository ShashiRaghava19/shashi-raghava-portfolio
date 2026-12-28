import { useState } from 'react';
import { ArrowUpRight, Copy, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../common/Reveal';
import styles from './Contact.module.css';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({ onNotify }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const hasEndpoint = Boolean(profile.contactForm?.endpoint);
  const hasEmail = Boolean(profile.email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      onNotify?.('Email address copied to clipboard.');
    } catch {
      onNotify?.(`Email: ${profile.email}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill out all fields before sending.',
      });
      return;
    }

    if (!hasEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Contact form delivery is not configured yet, so no fake confirmation is shown. Set `contactForm.endpoint` in `src/data/profile.js` (e.g., Formspree or Web3Forms) to enable live submissions.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending...' });

    try {
      const response = await fetch(profile.contactForm.endpoint, {
        method: profile.contactForm.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }

      setForm(initialForm);
      setStatus({
        type: 'success',
        message: 'Message delivered. Thank you for reaching out.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error
            ? `Delivery failed (${err.message}). Please connect via LinkedIn or GitHub.`
            : 'Delivery failed. Please connect via LinkedIn or GitHub.',
      });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.layout}>
          {/* Left editorial column */}
          <Reveal className={styles.leftCol}>
            <span className={styles.eyebrow}>CONTACT</span>
            <h2 className={styles.heading}>Have an interesting problem to solve?</h2>
            <p className={styles.description}>
              I&apos;m interested in software engineering opportunities, collaborative projects,
              and conversations around technology.
            </p>

            <dl className={styles.linksList}>
              <div className={styles.linkRow}>
                <dt>GitHub</dt>
                <dd>
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directLink}
                  >
                    <span>{profile.social.githubHandle}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className={styles.linkRow}>
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directLink}
                  >
                    <span>{profile.social.linkedinHandle}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className={styles.linkRow}>
                <dt>Email</dt>
                <dd>
                  {hasEmail ? (
                    <span className={styles.emailWrap}>
                      <a href={`mailto:${profile.email}`} className={styles.directLink}>
                        {profile.email}
                      </a>
                      <button
                        type="button"
                        className={styles.copyBtn}
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                      >
                        <Copy size={13} />
                      </button>
                    </span>
                  ) : (
                    <span className={styles.emailPlaceholder}>
                      {profile.emailPlaceholder}{' '}
                      <span className={styles.hint}>(configurable in profile.js)</span>
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Right minimal form */}
          <Reveal delay={80} className={styles.formCol}>
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.rowTwo}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Software engineering internship, project, or inquiry"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write a brief message..."
                  className={styles.textarea}
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`${styles.feedback} ${
                    status.type === 'success'
                      ? styles.feedbackSuccess
                      : status.type === 'error'
                        ? styles.feedbackError
                        : styles.feedbackInfo
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={15} className={styles.feedbackIcon} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={15} className={styles.feedbackIcon} aria-hidden="true" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className={styles.formFooter}>
                {!hasEndpoint && (
                  <span className={styles.endpointHint}>Form endpoint not configured</span>
                )}
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.type === 'submitting'}
                >
                  <Send size={14} />
                  <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
