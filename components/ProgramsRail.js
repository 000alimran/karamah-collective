'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { programList } from '@/lib/content';
import Arrow from './Arrow';
import { scenesBySlug } from './Scenes';

const ART = { janazah: 'art-night', manarah: 'art-day', 'fajr-journal-club': 'art-dawn', 'neurodiverse-muslims': 'art-dusk' };

// Programs slide sideways while the section is pinned.
export default function ProgramsRail() {
  const section = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);
  const [count, setCount] = useState(1);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const wide = window.innerWidth > 860;
      setDistance(wide ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const x = useTransform(smooth, (v) => -v * distance);
  useEffect(() => smooth.on('change', (v) => setCount(Math.min(programList.length, 1 + Math.floor(v * programList.length * 0.999)))), [smooth]);

  return (
    <section className="rail" id="programs" ref={section} style={{ height: distance ? `calc(100vh + ${distance}px)` : undefined }} aria-labelledby="programs-title">
      <div className="rail-sticky">
        <div className="container rail-head">
          <div>
            <p className="eyebrow">Programs</p>
            <h2 id="programs-title">One collective. <em>Four</em> ways we help.</h2>
          </div>
          <span className="rail-count" aria-hidden="true">0{count} / 0{programList.length}</span>
        </div>
        <motion.div className="rail-track" ref={track} style={{ x }}>
          {programList.map((p) => {
            const Scene = scenesBySlug[p.slug];
            const night = p.slug === 'janazah';
            return (
              <Link key={p.slug} href={`/programs/${p.slug}`} className={`rail-panel${night ? ' night' : ''}`} data-cursor>
                <div className="copy">
                  <span className="badge">{p.kicker}</span>
                  <h3>{p.name}</h3>
                  <p>{p.lead}</p>
                  <span className="more">Explore {p.name} <Arrow /></span>
                </div>
                <div className={`art ${ART[p.slug]}`} style={{ color: night ? '#D3E5EA' : '#072D31' }}>
                  <Scene />
                </div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
