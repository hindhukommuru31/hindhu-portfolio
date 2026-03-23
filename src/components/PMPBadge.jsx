import { useRef, useEffect } from 'react';
import styles from './PMPBadge.module.css';

export default function PMPBadge() {
  const badgeRef = useRef(null);
  const sceneRef = useRef(null);
  const floatingRef = useRef(true);
  const rafRef = useRef(null);

  useEffect(() => {
    const badge = badgeRef.current;
    const scene = sceneRef.current;
    if (!badge || !scene) return;

    let ft = 0;
    function floatBadge() {
      if (!floatingRef.current) return;
      ft += 0.015;
      const rx = Math.sin(ft * 0.7) * 6;
      const ry = Math.sin(ft) * 10;
      badge.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      rafRef.current = requestAnimationFrame(floatBadge);
    }
    floatBadge();

    const onMove = (e) => {
      if (!floatingRef.current) return;
      const rect = scene.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = (clientX - cx) / (rect.width / 2);
      const y = (clientY - cy) / (rect.height / 2);
      badge.style.transform = `rotateX(${-y * 20}deg) rotateY(${x * 26}deg) scale(1.04)`;
      badge.style.transition = 'transform .08s linear';
    };

    const onEnter = () => {
      floatingRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
    const onLeave = () => {
      floatingRef.current = true;
      badge.style.transition = 'transform .4s ease';
      badge.style.transform = '';
      floatBadge();
    };

    scene.addEventListener('mousemove', onMove);
    scene.addEventListener('touchmove', onMove, { passive: true });
    scene.addEventListener('mouseenter', onEnter);
    scene.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      scene.removeEventListener('mousemove', onMove);
      scene.removeEventListener('touchmove', onMove);
      scene.removeEventListener('mouseenter', onEnter);
      scene.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className={styles.scene} ref={sceneRef}>
      <div className={styles.glow} />
      <div className={`${styles.orbit} ${styles.orbit1}`} />
      <div className={`${styles.orbit} ${styles.orbit2}`} />
      <div className={`${styles.orbit} ${styles.orbit3}`} />
      {[...Array(6)].map((_, i) => (
        <div key={i} className={`${styles.sparkle} ${styles[`sparkle${i + 1}`]}`} />
      ))}

      <div className={styles.badge3d} ref={badgeRef}>
        <div className={styles.face}>
          <div className={styles.inner}>
            <div className={styles.logoWrap}>
              <svg viewBox="0 0 48 48" fill="none" width="28" height="28">
                <polygon points="24,5 43,39 5,39" stroke="rgba(180,220,255,0.7)" strokeWidth="2" fill="none" strokeLinejoin="round"/>
                <polygon points="24,14 36,34 12,34" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.6)" strokeWidth="1.2"/>
                <circle cx="24" cy="26" r="2.8" fill="rgba(56,189,248,0.9)"/>
                <line x1="17" y1="39" x2="17" y2="44" stroke="rgba(56,189,248,0.5)" strokeWidth="1.5"/>
                <line x1="24" y1="39" x2="24" y2="45" stroke="rgba(56,189,248,0.5)" strokeWidth="1.5"/>
                <line x1="31" y1="39" x2="31" y2="44" stroke="rgba(56,189,248,0.5)" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className={styles.pmpText}>PMP</div>
            <div className={styles.certText}>Project Management Professional</div>
            <div className={styles.divider} />
            <div className={styles.year}>Certified · 2025</div>
            <div className={styles.pmiName}>Project Management Institute</div>
          </div>
        </div>
      </div>
    </div>
  );
}
