'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import Counter from './Counter';
import SmartLink from './SmartLink';
import { useCalm } from './CalmProvider';
import { population } from '@/lib/content';

// 1,200 dots, one for every 100 Muslims estimated to live in Finland.
// The ones that light up are registered members of an Islamic community.
export default function DotsStory() {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const inView = useInView(wrap, { once: true, margin: '-15% 0px' });
  const { calm } = useCalm();
  const total = Math.round(population.estimate / population.perDot);
  const lit = Math.round(population.registered / population.perDot);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const cols = 40;
    const rows = Math.ceil(total / cols);
    // A fixed shuffle so the same dots light up every time.
    const order = Array.from({ length: total }, (_, i) => i);
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const rank = new Int32Array(total);
    order.forEach((v, k) => { rank[v] = k; });
    let raf = 0;
    const start = performance.now();

    const draw = (t) => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== Math.round(r.width * dpr)) {
        c.width = Math.round(r.width * dpr);
        c.height = Math.round(r.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, r.width, r.height);
      const gap = r.width / cols;
      const rad = gap * 0.3;
      const el = calm || !inView ? (inView ? 99 : 0) : (t - start) / 1000;
      const appear = Math.min(1, el / 1.2);
      const litProgress = Math.max(0, Math.min(1, (el - 1.4) / 2.4));
      const litCount = Math.round(lit * litProgress);
      for (let i = 0; i < total; i++) {
        const x = (i % cols) * gap + gap / 2;
        const y = Math.floor(i / cols) * gap + gap / 2;
        const rowDelay = Math.floor(i / cols) / rows;
        const a = Math.max(0, Math.min(1, appear * 1.6 - rowDelay * 0.6));
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        const isLit = rank[i] < litCount;
        if (isLit) {
          ctx.fillStyle = 'rgba(120, 205, 230, 0.95)';
          ctx.shadowColor = 'rgba(0, 115, 165, 0.9)';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(249, 248, 242, ${0.16 * a})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      setShown(litCount);
      if (!calm && inView && el < 4.2) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onResize = () => requestAnimationFrame(draw);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [inView, calm, total, lit]);

  return (
    <section className="section dots dark" ref={wrap} aria-labelledby="dots-title">
      <div className="container dots-grid">
        <div>
          <p className="eyebrow">Why the Janazah Initiative exists</p>
          <h2 id="dots-title">Each dot is <em>100 people</em><span className="pn">.</span></h2>
          <div className="dots-figures">
            <div>
              <span className="dots-num"><Counter value={population.estimate} suffix="+" /></span>
              <span>Muslims estimated to live in Finland</span>
            </div>
            <div className="lit">
              <span className="dots-num"><Counter value={population.registered} /></span>
              <span>registered members of an Islamic community</span>
            </div>
          </div>
          <p className="lead">The gap matters: registration can affect how burial arrangements are processed. Families outside the registers often find out what that means at the hardest moment.</p>
          <div className="btn-row" style={{ marginTop: 26 }}>
            <SmartLink href="/programs/janazah" className="btn btn-light">About the initiative</SmartLink>
            <SmartLink href="/contact?topic=janazah" className="btn btn-ghost">Request support</SmartLink>
          </div>
        </div>
        <figure className="dots-figure">
          <canvas ref={canvas} role="img" aria-label={`${total} dots, ${lit} of them lit: about one in four Muslims in Finland is a registered member of an Islamic community.`} />
          <figcaption>
            <span className="dots-key"><i className="k-lit" /> {shown} lit, registered</span>
            <span className="dots-key"><i /> {total} in all</span>
          </figcaption>
        </figure>
      </div>
      <div className="container">
        <p className="dots-source">Sources: {population.estimateSource} {population.registeredSource} The figures come from different years, so the comparison is approximate.</p>
      </div>
    </section>
  );
}
