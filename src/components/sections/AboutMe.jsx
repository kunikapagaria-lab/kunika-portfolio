import React from 'react';
import styles from './sections.module.css';

const CATEGORY_LABELS = {
  technical: 'Technical',
  tools:     'Tools & Technologies',
  soft:      'Soft Skills',
  languages: 'Languages',
}

function LoadingState() {
  return (
    <div style={{ padding: '60px 70px', opacity: 0.4 }}>
      <div className="handwritten" style={{ fontSize: 28 }}>loading…</div>
    </div>
  );
}

export default function AboutMe({ accent, data, loading }) {
  if (loading || !data) {
    return <div className="page-content"><LoadingState /></div>;
  }

  const borderAccent = accent ? `${accent}55` : 'rgba(0,0,0,0.15)';
  const bgAccent     = accent ? `${accent}0f` : 'rgba(0,0,0,0.02)';

  return (
    <div className="page-content">
      <div className={styles.scrollContainer}>
        <div className={styles.header}>
          <h1 className="handwritten" style={{ color: accent }}>about me</h1>
          <span className="mono page-num">— 01 / 03</span>
        </div>
        <div className={styles.rule} style={{ background: accent }} />

        <div className={styles.gridTwoColumn}>
          {/* Left: profile photo */}
          <div className={styles.leftCol}>
            <div className={styles.photoContainer}>
              {data.profileImage?.asset?.url ? (
                <img
                  src={data.profileImage.asset.url}
                  alt="Profile photo"
                  className={styles.profilePhoto}
                />
              ) : (
                <div
                  className={styles.photoPlaceholder}
                  style={{
                    background: `repeating-linear-gradient(45deg, ${accent}22 0 10px, ${accent}14 10px 20px)`,
                    border: `1.5px dashed ${accent}88`,
                  }}
                >
                  portrait.jpg
                </div>
              )}
            </div>
          </div>

          {/* Right: skills + experience */}
          <div className={styles.rightCol}>
            {/* Skills by category */}
            {(data.skillGroups || []).map((group) => (
              <div key={group.category} style={{ marginBottom: 28 }}>
                <div className="mono status-label" style={{ marginBottom: 10 }}>
                  {CATEGORY_LABELS[group.category] || group.category}
                </div>
                <div className={styles.toolkitTags}>
                  {(group.items || []).map((skill) => (
                    <span
                      key={skill}
                      className={styles.toolkitTag}
                      style={{ border: `1px solid ${borderAccent}`, background: bgAccent }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Experience */}
            {(data.experience || []).length > 0 && (
              <div style={{ marginTop: 12 }}>
                <div className="mono status-label" style={{ marginBottom: 16 }}>Experience</div>
                <div className={styles.experienceList}>
                  {data.experience.map((entry, i) => (
                    <div key={i} className={styles.experienceEntry}>
                      <div className={styles.experienceHeader}>
                        <span className="handwritten" style={{ fontSize: 18, color: accent }}>
                          {entry.name}
                        </span>
                        <span className="mono" style={{ fontSize: 11, color: '#888' }}>
                          {entry.year}
                        </span>
                      </div>
                      {entry.description && (
                        <p className={styles.experienceDesc}>{entry.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
