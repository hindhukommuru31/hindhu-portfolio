import { useEffect, useRef, useState } from 'react';
import styles from './Sections.module.css';
import { stats, summary, skills, experience, education, projects } from '../data/resume';

/* ── Reveal hook ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${visible ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ── Stats Strip ── */
export function StatsStrip() {
  return (
    <div className={styles.statsStrip}>
      <div className={styles.statsInner}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>{s.val}</span>
              <span className={styles.statLbl}>{s.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ── Section wrapper ── */
function Section({ id, num, titleA, titleB, children, alt }) {
  return (
    <section className={`${styles.pgSec} ${alt ? styles.pgSecAlt : ''}`} id={id}>
      <div className={styles.secInner}>
        <Reveal>
          <div className={styles.secLabel}>
            <span className={styles.secNum}>{num}</span>
            <div className={styles.secLine} />
          </div>
          <h2 className={styles.secTitle}>{titleA} <em>{titleB}</em></h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/* ── Summary ── */
export function Summary() {
  return (
    <Section id="summary" num="01 — About" titleA="Professional" titleB="Summary">
      <Reveal delay={100}>
        <p className={styles.sumText}>{summary}</p>
      </Reveal>
    </Section>
  );
}

/* ── Skills ── */
export function Skills() {
  return (
    <Section id="skills" num="02 — Skills" titleA="Core" titleB="Competencies" alt>
      <Reveal delay={100}>
        <div className={styles.skGrid}>
          {skills.map((s, i) => (
            <div key={s.title} className={styles.skCard}>
              <div className={styles.skTitle}>{s.title}</div>
              <div className={styles.skTags}>
                {s.tags.map(t => <span key={t} className={styles.skTag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ── Experience ── */
function ExpCard({ exp, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <Reveal delay={index * 100}>
      <div className={`${styles.expCard} ${open ? styles.expOpen : ''}`}>
        <div className={styles.expHdr} onClick={() => setOpen(!open)}>
          <div className={styles.expLw}>
            <div className={styles.expLogo} style={{ background: exp.color }}>{exp.logo}</div>
            <div>
              <div className={styles.expCo}>{exp.company}</div>
              <div className={styles.expLoc}>{exp.location}</div>
              <div className={styles.expRole}>{exp.role}</div>
            </div>
          </div>
          <div className={styles.expRight}>
            <span className={styles.expDate}>{exp.date}</span>
            <div className={styles.expToggle}>▾</div>
          </div>
        </div>
        <div className={styles.expBody}>
          <div className={styles.expBodyIn}>
            <ul className={styles.expBuls}>
              {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div className={styles.expStack}>
              <span className={styles.stackLbl}>Stack:</span>
              {exp.stack.split(' · ').map(chip => (
                <span key={chip} className={styles.sChip}>{chip}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Experience() {
  return (
    <Section id="experience" num="03 — Career" titleA="Professional" titleB="Experience">
      <div className={styles.expList}>
        {experience.map((e, i) => <ExpCard key={e.company} exp={e} index={i} />)}
      </div>
    </Section>
  );
}

/* ── Education ── */
export function Education() {
  return (
    <Section id="education" num="04 — Education" titleA="Academic" titleB="Background" alt>
      <Reveal delay={100}>
        <div className={styles.eduCard}>
          <div>
            <div className={styles.eduDeg}>{education.degree}</div>
            <div className={styles.eduSchool}>{education.school} · {education.location}</div>
            <div className={styles.eduDet}>{education.period}</div>
            <div className={styles.eduCert}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
              {education.cert}
            </div>
          </div>
          <div className={styles.gpaBub}>
            <div className={styles.gpaV}>{education.gpa}</div>
            <div className={styles.gpaL}>GPA / 4.0</div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ── Projects ── */
export function Projects() {
  return (
    <Section id="projects" num="05 — Projects" titleA="Selected" titleB="Projects">
      <div className={styles.projGrid}>
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 150}>
            <div className={styles.projCard}>
              <div className={styles.projIco}>{p.icon}</div>
              <div className={styles.projTitle}>{p.title}</div>
              <div className={styles.projDate}>{p.date}</div>
              <p className={styles.projDesc}>{p.desc}</p>
              <div className={styles.projChips}>
                {p.chips.map(c => <span key={c} className={styles.pChip}>{c}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
