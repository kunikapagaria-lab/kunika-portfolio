import React from 'react';
import styles from './sections.module.css';

function LoadingState() {
  return (
    <div style={{ padding: '60px 70px', opacity: 0.4 }}>
      <div className="handwritten" style={{ fontSize: 28 }}>loading…</div>
    </div>
  );
}

export default function Work({ accent, data, loading }) {
  if (loading || !data || data.length === 0) {
    return <div className="page-content"><LoadingState /></div>;
  }

  return (
    <div className="page-content">
      <div className={styles.scrollContainer}>
        <div className={styles.header}>
          <h1 className="handwritten" style={{ color: accent }}>work</h1>
          <span className="mono page-num">— 02 / 03</span>
        </div>
        <div className={styles.rule} style={{ background: accent }} />

        <p className="serif work-subtitle">
          A selected stack of things I've built and designed.
        </p>

        <div className={styles.projectList}>
          {data.map((p) => (
            <div key={p._id} className={styles.projectEntry} style={{ '--item-accent': accent }}>
              {p.image?.asset?.url && (
                <img
                  src={p.image.asset.url}
                  alt={p.name}
                  className={styles.projectImage}
                />
              )}
              <div className={styles.projectEntryBody}>
                <div className={styles.projectEntryHeader}>
                  <h3 className="serif project-card-title">{p.name}</h3>
                  <div className={styles.projectLinks}>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}
                        style={{ color: accent }}
                      >
                        GitHub ↗
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}
                        style={{ color: accent }}
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>
                <p className={styles.projectDesc}>{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
