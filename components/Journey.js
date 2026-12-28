'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { journey } from '@/lib/content';
import Arrow from './Arrow';

// "Dignity at every step." A path draws itself as you scroll; each stop is one program.
export default function Journey() {
  const trackRef = useRef(null);
  const stepRefs = useRef([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 70%', 'end 80%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const pathRef = useRef(null);
  const [dot, setDot] = useState({ x: 50, y: 0 });

  // Keep the dot exactly on the line as it draws
  useMotionValueEvent(progress, 'change', (v) => {
    const path = pathRef.current;
    if (!path) return;
    const pt = path.getPointAtLength(path.getTotalLength() * Math.min(1, Math.max(0, v)));
    setDot({ x: (pt.x / 120) * 100, y: (pt.y / 760) * 100 });
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // A gentle meandering line, echoing the rounded "M" of the wordmark
  const d = 'M60 0 C 60 80, 20 110, 20 190 S 100 300, 100 380 S 20 490, 20 570 S 60 680, 60 760';

  return (
    <div className="journey-track" ref={trackRef}>
      <div className="journey-line" aria-hidden="true">
        <svg viewBox="0 0 120 760" preserveAspectRatio="none">
          <path d={d} stroke="color-mix(in srgb, #F9F8F2 14%, transparent)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
          <motion.path
            ref={pathRef}
            d={d}
            stroke="#B8D3D8"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ pathLength: progress }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: 18,
            height: 18,
            marginLeft: -9,
            marginTop: -9,
            borderRadius: '50%',
            background: '#F9F8F2',
            boxShadow: '0 0 0 8px rgba(249,248,242,0.12)',
          }}
        />
      </div>
      <div className="journey-steps">
        {journey.map((s, i) => (
          <article
            key={s.step}
            data-index={i}
            ref={(el) => (stepRefs.current[i] = el)}
            className={`journey-step${active === i ? ' active' : ''}`}
          >
            <div className="num" aria-hidden="true">{s.step}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Link className="program-pill" href={s.href}>
              {s.program} <Arrow />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
