'use client';
import { useEffect, useRef, useState } from 'react';
import { useCalm } from './CalmProvider';

// Light snowfall, only in the Finnish winter (November to March, by Helsinki's calendar).
export default function Snow({ count = 90 }) {
  const ref = useRef(null);
  const { calm } = useCalm();
  const [winter, setWinter] = useState(false);

  useEffect(() => {
    const m = Number(new Date().toLocaleString('en-GB', { timeZone: 'Europe/Helsinki', month: 'numeric' }));
    setWinter(m >= 11 || m <= 3);
  }, []);

  useEffect(() => {
    if (!winter || calm || !ref.current) return;
    const c = ref.current;
    const ctx = c.getContext('2d');
    let w, h, raf, visible = true;
    const flakes = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 2.2, s: 0.15 + Math.random() * 0.5, d: Math.random() * 6 }));
    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += (f.s * 0.9) / h * 1.6;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        const x = f.x * w + Math.sin(t / 1600 + f.d) * 14;
        ctx.beginPath();
        ctx.arc(x, f.y * h, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 248, 242, ${0.25 + f.r / 5})`;
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(draw); });
    resize();
    io.observe(c);
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize); };
  }, [winter, calm, count]);

  if (!winter || calm) return null;
  return <canvas ref={ref} className="snow" aria-hidden="true" />;
}
