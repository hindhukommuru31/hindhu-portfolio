import { useEffect } from 'react';
import styles from './ResumeModal.module.css';
import { profile, experience, skills, education, projects } from '../data/resume';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.box}>
        {/* Top bar */}
        <div className={styles.bar}>
          <div className={styles.barL}>
            <div className={styles.ico}>
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <div>
              <div className={styles.barTitle}>{profile.name} — Resume</div>
              <div className={styles.barSub}>{profile.subtitle}</div>
            </div>
          </div>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className={styles.body}>
          <div className={styles.rName}>{profile.name}</div>
          <div className={styles.rContact}>
            <span>{profile.phone}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">{profile.linkedin}</a>
            <span>{profile.location}</span>
          </div>

          <div className={styles.rSec}>
            <div className={styles.rSecT}>Core Competencies</div>
            {skills.map(s => (
              <div key={s.title} className={styles.rComp}>
                <strong>{s.title}: </strong><span>{s.tags.join(', ')}</span>
              </div>
            ))}
          </div>

          <div className={styles.rSec}>
            <div className={styles.rSecT}>Professional Experience</div>
            {experience.map(e => (
              <div key={e.company} className={styles.rExp}>
                <div className={styles.rExpHdr}>
                  <div className={styles.rRole}>{e.role}</div>
                  <div className={styles.rDate}>{e.date}</div>
                </div>
                <div className={styles.rCo}>{e.company} · {e.location}</div>
                <ul className={styles.rBuls}>
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                <div className={styles.rStack}>Stack: {e.stack}</div>
              </div>
            ))}
          </div>

          <div className={styles.rSec}>
            <div className={styles.rSecT}>Education</div>
            <div className={styles.rExpHdr}>
              <div><div className={styles.rDeg}>{education.degree}</div><div className={styles.rSchool}>{education.school} · {education.location}</div></div>
              <div className={styles.rDet}>{education.period}</div>
            </div>
            <div className={styles.rDet} style={{marginTop:'3px'}}>GPA: {education.gpa} / 4.0</div>
          </div>

          <div className={styles.rSec}>
            <div className={styles.rSecT}>Certifications</div>
            <div className={styles.rCert}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
              {education.cert}
            </div>
          </div>

          <div className={styles.rSec}>
            <div className={styles.rSecT}>Selected Projects</div>
            {projects.map(p => (
              <div key={p.title} className={styles.rProj}>
                <div className={styles.rPt}>{p.title}</div>
                <div className={styles.rPd}>{p.date}</div>
                <p className={styles.rPdesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={styles.foot}>
          <button className={`${styles.mBtn} ${styles.mGhost}`} onClick={onClose}>Close</button>
          <a className={`${styles.mBtn} ${styles.mSolid}`} href={`mailto:${profile.email}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
