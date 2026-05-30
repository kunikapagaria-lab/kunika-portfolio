import React, { useState } from 'react';
import styles from './sections.module.css';

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

function LoadingState() {
  return (
    <div style={{ padding: '60px 70px', opacity: 0.4 }}>
      <div className="handwritten" style={{ fontSize: 28 }}>loading…</div>
    </div>
  );
}

export default function Contact({ accent, data, loading }) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const borderAccent = accent ? `${accent}33` : 'rgba(0,0,0,0.1)';
  const lineAccent = accent ? `${accent}18` : 'rgba(0,0,0,0.04)';
  const inputBorderAccent = accent ? `${accent}55` : 'rgba(0,0,0,0.2)';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!FORMSPREE_ID) {
      setSent(true);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) setSent(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="page-content">
        <LoadingState />
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className={styles.scrollContainer}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className="handwritten" style={{ color: accent }}>
            contact
          </h1>
          <span className="mono page-num">— 03 / 03</span>
        </div>
        <div className={styles.rule} style={{ background: accent }} />

        {/* 2-Column Layout */}
        <div className={styles.gridTwoColumn}>
          {/* Left Column: Intro text and Social Links */}
          <div className={styles.leftCol}>
            <p className="serif contact-lead">
              {data.leadText}
            </p>
            <p className={styles.bioBody} style={{ marginBottom: 36 }}>
              {data.availabilityNote}
            </p>

            <div className={styles.contactDetailsList}>
              {(data.links || []).map((item) => (
                <div key={item.label} className={styles.contactDetailGroup}>
                  <div className="mono status-label" style={{ marginBottom: 4 }}>{item.label}</div>
                  {item.url ? (
                    <a
                      href={item.url}
                      className="serif contact-detail-link"
                      style={{ borderBottom: `1px solid ${accent}66` }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="serif contact-detail-val">{item.value}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Ruled notebook paper message form */}
          <div className={styles.rightCol}>
            <div
              className={styles.noteFormContainer}
              style={{
                border: `1px solid ${borderAccent}`,
                backgroundImage: `repeating-linear-gradient(180deg, transparent 0 27px, ${lineAccent} 27px 28px)`,
              }}
            >
              <div className="handwritten form-title" style={{ color: accent }}>
                leave a note ↓
              </div>

              {!sent ? (
                <form onSubmit={handleSubmit}>
                  <label htmlFor="contact-name" className="sr-only">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    placeholder="your name"
                    className={styles.noteInput}
                    style={{ borderBottom: `1px solid ${inputBorderAccent}` }}
                    required
                  />
                  <label htmlFor="contact-email" className="sr-only">Your email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="your email"
                    className={styles.noteInput}
                    style={{ borderBottom: `1px solid ${inputBorderAccent}` }}
                    required
                  />
                  <label htmlFor="contact-message" className="sr-only">Your message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="say hi — i read every one ♡"
                    rows={5}
                    className={styles.noteTextarea}
                    style={{ borderBottom: `1px solid ${inputBorderAccent}` }}
                    required
                  />
                  <button
                    type="submit"
                    className={styles.noteSubmitBtn}
                    style={{ background: accent }}
                    disabled={submitting}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    {submitting ? 'sending…' : 'send it ✿'}
                  </button>
                </form>
              ) : (
                <div className={styles.successState}>
                  <div className="handwritten success-title" style={{ color: accent }}>
                    sent! ♡
                  </div>
                  <p className={styles.successDesc}>I'll write back soon.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
