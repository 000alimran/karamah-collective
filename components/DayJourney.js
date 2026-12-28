'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { journey } from '@/lib/content';
import { useCalm } from './CalmProvider';
import Arrow from './Arrow';
import { scenesBySlug } from './Scenes';
import { Ar, archPath } from './Arch';
import { now as nowInHelsinki } from '@/lib/prayer';
import Aurora from './Aurora';

// "Dignity at every step." One day, from Fajr to Isha. The sky changes as you scroll;
// each part of the day introduces one program. The day ends at night with the Janazah Initiative.
const STOPS = [0.1, 0.37, 0.63, 0.9];
// Each time of day holds its colours for a while, then changes quickly at the
// same point the words change, so no muddy in-between sky lingers.
const RANGE = [0, 0.2, 0.27, 0.46, 0.54, 0.73, 0.8, 1];
const hold = (a) => [a[0], a[0], a[1], a[1], a[2], a[2], a[3], a[3]];
// Brand colours only: Deep Indigo, Dark Teal, Dark Cyan, Deep Ocean Blue and Ivory, with their tints.
const SKY_TOP = ['#1E1A45', '#CFE3EA', '#0E4E5C', '#140F2F'];
const SKY_BOTTOM = ['#4F7488', '#F9F8F2', '#6FA3AE', '#072D31'];
const SUN = ['#F1DCCB', '#FFF6DD', '#E8E6D6', '#F9F8F2'];
const HILL_A = ['#2B4C5E', '#A8C8CA', '#0A4752', '#0B3A3F'];
const HILL_B = ['#183647', '#7FAAB0', '#06333B', '#062226'];
const INK = ['#F9F8F2', '#072D31', '#F9F8F2', '#F9F8F2'];

// A Finnish treeline: spruce and pine with a few birches, then the shore of a lake.
const rnd = (i, n) => { const x = Math.sin(i * 91.7 + n * 47.3) * 43758.5453; return x - Math.floor(x); };
const FOREST = (() => {
  let d = '';
  let x = -10;
  let i = 0;
  while (x < 1460) {
    const h = 34 + rnd(i, 1) * 58;
    const w = 9 + rnd(i, 2) * 9;
    const base = 214 + Math.sin(x / 210) * 10;
    if (rnd(i, 3) < 0.16) {
      d += `M${x - 1.5} ${base} L${x - 1.5} ${base - h * 1.05} L${x + 1.5} ${base - h * 1.05} L${x + 1.5} ${base} Z `;
      d += `M${x} ${base - h * 1.05} m${-w * 0.9} ${h * 0.25} a${w * 0.9} ${h * 0.32} 0 1 1 ${w * 1.8} 0 a${w * 0.9} ${h * 0.32} 0 1 1 ${-w * 1.8} 0 `;
    } else {
      d += `M${x - w} ${base} L${x - w * 0.55} ${base - h * 0.42} L${x - w * 0.8} ${base - h * 0.42} L${x - w * 0.35} ${base - h * 0.72} L${x - w * 0.55} ${base - h * 0.72} L${x} ${base - h} L${x + w * 0.55} ${base - h * 0.72} L${x + w * 0.35} ${base - h * 0.72} L${x + w * 0.8} ${base - h * 0.42} L${x + w * 0.55} ${base - h * 0.42} L${x + w} ${base} Z `;
    }
    x += w * 1.1 + rnd(i, 4) * 16;
    i += 1;
  }
  return d;
})();

const STARS = Array.from({ length: 60 }, (_, i) => {
  const r = (n) => {
    const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return { left: r(1) * 100, top: r(2) * 60, delay: r(3) * 3, size: 1 + r(4) * 2 };
});

function StaticDay() {
  return (
    <section className="section" aria-labelledby="day-title">
      <div className="container">
        <p className="eyebrow">Dignity at every step</p>
        <h2 id="day-title">From Fajr to Isha, we are there<span className="pn">.</span></h2>
        <div className="day-static">
          {journey.map((s) => {
            const Scene = scenesBySlug[s.slug];
            return (
              <div className="day-item" key={s.step}>
                <div>
                  <div className="day-time">{s.time}</div>
                  <h3 style={{ fontSize: '2.2rem' }}>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                  <Link className="text-link" href={s.href}>{s.program}</Link>
                </div>
                <div style={{ color: 'var(--cyan)' }}><Scene /></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function DayJourney() {
  const ref = useRef(null);
  const { calm } = useCalm();
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.5 });

  const top = useTransform(p, RANGE, hold(SKY_TOP));
  const bottom = useTransform(p, RANGE, hold(SKY_BOTTOM));
  const bg = useTransform([top, bottom], ([a, b]) => `linear-gradient(180deg, ${a} 0%, ${b} 100%)`);
  const sun = useTransform(p, RANGE, hold(SUN));
  const glow = useTransform(sun, (c) => `0 0 80px 30px ${c}66, 0 0 0 18px ${c}22`);
  const hillA = useTransform(p, RANGE, hold(HILL_A));
  const hillB = useTransform(p, RANGE, hold(HILL_B));
  const ink = useTransform(p, RANGE, hold(INK));
  const starOpacity = useTransform(p, RANGE, hold([0.55, 0, 0.12, 1]));
  const auroraOpacity = useTransform(p, RANGE, hold([0, 0, 0, 1]));
  const [narrow, setNarrow] = useState(false);
  const [live, setLive] = useState(null);
  useEffect(() => {
    const n = nowInHelsinki();
    setLive({ period: n.period, name: n.current.name });
  }, []);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  // On phones the words sit low, so the sun keeps to the upper right.
  const sunX = useTransform(p, (v) => (narrow ? `calc(${52 + v * 30}vw)` : `calc(${30 + v * 60}vw)`));
  // On wide screens the sun travels across the top of the sky, clear of the words and the arch.
  const sunY = useTransform(p, (v) => (narrow ? `calc(${30 - Math.sin(Math.PI * Math.min(v, 0.5)) * 18}vh)` : `calc(${26 - Math.sin(Math.PI * v) * 20}vh)`));

  // Switch the words at the midpoints between the sky stops, using the same
  // smoothed value as the colours so text and sky always agree.
  useMotionValueEvent(p, 'change', (v) => {
    let next = 0;
    for (let i = 1; i < STOPS.length; i++) if (v >= (STOPS[i - 1] + STOPS[i]) / 2) next = i;
    setIndex((cur) => (cur === next ? cur : next));
  });

  if (calm) return <StaticDay />;

  return (
    <section className="day" ref={ref} aria-label="Dignity at every step: one day with Karamah">
      <motion.div className="day-sticky" style={{ background: bg, color: ink }}>
        <motion.div className="day-aurora" style={{ opacity: auroraOpacity }}><Aurora /></motion.div>
        <motion.div className="day-stars" style={{ opacity: starOpacity }} aria-hidden="true">
          {STARS.map((st, i) => (
            <span key={i} style={{ left: `${st.left}%`, top: `${st.top}%`, width: st.size, height: st.size, animationDelay: `${st.delay}s` }} />
          ))}
        </motion.div>
        <motion.div className="day-sun" style={{ x: sunX, y: sunY, background: sun, boxShadow: glow }} aria-hidden="true" />
        <svg className="day-hills" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <motion.path d="M0 200 C 240 150, 420 190, 640 170 S 1060 130, 1440 180 L1440 320 L0 320Z" style={{ fill: hillA, opacity: 0.55 }} />
          <motion.path d={FOREST} style={{ fill: hillA }} />
          <motion.path d="M0 212 C 300 206, 700 220, 1440 210 L1440 320 L0 320Z" style={{ fill: hillA }} />
          <motion.path d="M0 236 L1440 236 L1440 320 L0 320Z" style={{ fill: hillB }} />
          <g className="day-shore" stroke="currentColor" strokeWidth="1.2" opacity="0.22">
            <line x1="120" y1="252" x2="360" y2="252" /><line x1="520" y1="266" x2="680" y2="266" /><line x1="860" y1="250" x2="1180" y2="250" /><line x1="300" y1="284" x2="420" y2="284" /><line x1="1000" y1="292" x2="1300" y2="292" />
          </g>
        </svg>
        <div className="day-content">
          <div className="day-copy">
            <div style={{ display: 'grid' }}>
              {journey.map((st, i) => (
                <motion.div
                  key={st.step}
                  style={{ gridArea: '1 / 1', pointerEvents: i === index ? 'auto' : 'none' }}
                  initial={false}
                  animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : i < index ? -24 : 30 }}
                  transition={i === index ? { duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] } : { duration: 0.2, ease: 'easeIn' }}
                  aria-hidden={i !== index}
                >
                  <div className="day-time">
                    {st.time}
                    {live && live.period === i && <span className="day-now"><i /> Now in Helsinki</span>}
                  </div>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                  <Link className="day-pill" href={st.href} tabIndex={i === index ? 0 : -1}>
                    <span>{st.program}</span> <Arrow />
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="day-progress" aria-hidden="true">
              {journey.map((j, i) => <span key={j.step} className={i <= index ? 'on' : ''} />)}
            </div>
          </div>
          <div className="day-scene" style={{ display: 'grid' }}>
            {journey.map((st, i) => (
              <motion.div
                key={st.slug}
                className="day-arch"
                style={{ gridArea: '1 / 1' }}
                initial={false}
                animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 0.94 }}
                transition={i === index ? { duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] } : { duration: 0.22, ease: 'easeIn' }}
                aria-hidden="true"
              >
                <svg viewBox="0 0 320 420">
                  <motion.path
                    d={archPath(20, 20, 280, 390)}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    initial={false}
                    animate={{ pathLength: i === index ? 1 : 0 }}
                    transition={{ duration: 1.2, delay: i === index ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <path d={archPath(44, 44, 232, 366)} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
                </svg>
                <Ar className="day-ar">{st.ar}</Ar>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
