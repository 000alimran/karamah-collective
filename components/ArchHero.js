'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import ArchField from './ArchField';
import Snow from './Snow';
import Aurora from './Aurora';
import { now } from '@/lib/prayer';
import Magnetic from './Magnetic';
import SmartLink from './SmartLink';
import { useCalm } from './CalmProvider';
import { photos } from '@/lib/content';

// Home hero. A wall of brand arches; one arch is a window onto Helsinki.
// As you scroll, that window opens like a mihrab until it fills the screen.
export default function ArchHero() {
  const ref = useRef(null);
  const { calm } = useCalm();
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    document.documentElement.dataset.period = String(now().period);
    return () => mq.removeEventListener('change', on);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const width = useTransform(p, [0, 0.62], narrow ? ['62vw', '100vw'] : ['min(30vw, 440px)', '100vw']);
  const height = useTransform(p, [0, 0.62], narrow ? ['42svh', '100svh'] : ['68vh', '100vh']);
  const radius = useTransform(p, [0, 0.5, 0.62], ['999px', '420px', '0px']);
  const x = useTransform(p, [0, 0.62], narrow ? ['0vw', '0vw'] : ['22vw', '0vw']);
  const y = useTransform(p, [0, 0.62], narrow ? ['17svh', '0svh'] : ['4vh', '0vh']);
  const imgScale = useTransform(p, [0, 0.7], [1.25, 1]);
  const introOpacity = useTransform(p, [0, 0.28], [1, 0]);
  const introY = useTransform(p, [0, 0.28], [0, -60]);
  const storyOpacity = useTransform(p, [0.55, 0.75], [0, 1]);
  const storyY = useTransform(p, [0.55, 0.75], [40, 0]);
  const shade = useTransform(p, [0.4, 0.75], [0, 0.62]);

  return (
    <section className="ahero dark" ref={ref} style={calm ? { height: 'auto' } : undefined} aria-label="Dignity at every step">
      <div className="ahero-stage" style={calm ? { position: 'relative' } : undefined}>
        <Aurora className="aurora-hero" />
        <ArchField />
        <Snow />
        <motion.div
          className="ahero-window"
          style={calm ? undefined : { width, height, x, y, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
        >
          <motion.img
            src={`${photos.helsinkiWalk.src}&w=1800`}
            alt={photos.helsinkiWalk.alt}
            style={calm ? undefined : { scale: imgScale }}
            loading="eager"
            fetchPriority="high"
          />
          <motion.div className="ahero-shade" style={calm ? { opacity: 0.35 } : { opacity: shade }} />
        </motion.div>

        <motion.div className="container ahero-intro" style={calm ? undefined : { opacity: introOpacity, y: introY }}>
          <motion.p className="greet" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <span lang="fi">Tervetuloa</span> <i>·</i> <span lang="ar" dir="rtl" className="ar">أهلاً وسهلاً</span> <i>·</i> <span>Welcome</span>
          </motion.p>
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}>
            Community support for Muslims in Finland
          </motion.p>
          <h1>
            <span className="split-line"><motion.span initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ delay: 0.6, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>Dignity at</motion.span></span>
            <span className="split-line"><motion.span initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}><em>every</em> step<span className="pn">.</span></motion.span></span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
            <p className="hero-sub">Clear information, practical guidance and compassionate connections, for everyday questions and life’s most important moments.</p>
            <div className="btn-row">
              <Magnetic><SmartLink href="#need" className="btn btn-light">Find the help you need</SmartLink></Magnetic>
              <Magnetic><SmartLink href="/about" className="btn btn-ghost" arrow={false}>Who we are</SmartLink></Magnetic>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="container ahero-story" style={calm ? { opacity: 1 } : { opacity: storyOpacity, y: storyY }}>
          <img className="ahero-ar" src="/brand/logo-ar-ivory.png" alt="كرامة, Karamah" width="300" height="113" />
          <p>
            A winter street in Helsinki. Karamah exists so that every step, from the first week in a new city to a family’s
            last farewell, is taken with dignity<span className="pn">.</span>
          </p>
        </motion.div>

        <div className="container ahero-meta">
          <span className="scroll-cue"><i aria-hidden="true" /> Scroll to open</span>
          <span>Helsinki, Finland · 60.17° N</span>
        </div>
      </div>
    </section>
  );
}
