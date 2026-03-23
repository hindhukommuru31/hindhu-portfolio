import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import PMPBadge from './PMPBadge';
import { profile, tags } from '../data/resume';
import styles from './Hero.module.css';

export default function Hero({ onResumeClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    camera.position.set(0, 0, 18);

    const resize = () => {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    // Particles
    const pCount = 280;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i*3]   = (Math.random()-.5)*50;
      pPos[i*3+1] = (Math.random()-.5)*28;
      pPos[i*3+2] = (Math.random()-.5)*22 - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color:0x4a9de8, size:.055, transparent:true, opacity:.5 })));

    // Floating shapes
    const floaters = [];
    for (let i = 0; i < 10; i++) {
      const s = .2 + Math.random() * .45;
      const m = new THREE.Mesh(
        i%2===0 ? new THREE.IcosahedronGeometry(s,0) : new THREE.OctahedronGeometry(s,0),
        new THREE.MeshBasicMaterial({ color: i%3===0?0x38bdf8:i%3===1?0x1a6fd4:0x4a9de8, wireframe:true, transparent:true, opacity:.25+Math.random()*.15 })
      );
      m.position.set((Math.random()-.5)*36,(Math.random()-.5)*20,Math.random()*-8-3);
      m.userData = { rx:.003+Math.random()*.007, ry:.004+Math.random()*.006, phase:Math.random()*Math.PI*2, amp:.4+Math.random()*.5 };
      scene.add(m); floaters.push(m);
    }

    let mx = 0, my = 0;
    const onMouse = e => {
      mx = (e.clientX/window.innerWidth-.5)*2;
      my = (e.clientY/window.innerHeight-.5)*2;
    };
    window.addEventListener('mousemove', onMouse);

    let t = 0, rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += .01;
      floaters.forEach(f => {
        f.rotation.x += f.userData.rx;
        f.rotation.y += f.userData.ry;
        f.position.y += Math.sin(t + f.userData.phase) * .004 * f.userData.amp;
      });
      camera.position.x += (mx*1.2 - camera.position.x)*.035;
      camera.position.y += (-my*.8 - camera.position.y)*.035;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      renderer.dispose();
    };
  }, []);

  return (
    <section className={styles.hero} id="hero">
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.grid} />

      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Available for new opportunities
          </div>
          <h1 className={styles.h1}>
            Hindhu<br /><em>Kommuru</em>
          </h1>
          <p className={styles.sub}>{profile.subtitle}</p>
          <div className={styles.tags}>
            {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
          </div>
          <div className={styles.btns}>
            <button className={styles.btnP} onClick={onResumeClick}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              View Full Resume
            </button>
            <a href="#experience" className={styles.btnG}
               onClick={e => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({behavior:'smooth'}); }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
              Explore Experience
            </a>
          </div>
        </div>

        <div className={styles.right}>
          <PMPBadge />
        </div>
      </div>

      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
        <span className={styles.scrollLbl}>Scroll</span>
      </div>
    </section>
  );
}
