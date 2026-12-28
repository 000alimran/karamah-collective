'use client';
import { useEffect, useRef } from 'react';
import { useCalm } from './CalmProvider';

// Tiled Kaaf units (guideline p44-45). A soft light follows the pointer and lights the pattern up.
export default function PatternField({ light = false }) {
  const ref = useRef(null);
  const { calm } = useCalm();

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host || calm) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let t = 0;
    let pointerActive = false;
    const set = (x, y) => {
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
    };
    const onMove = (e) => {
      pointerActive = true;
      const r = host.getBoundingClientRect();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => set(e.clientX - r.left, e.clientY - r.top));
    };
    // Gentle drift when nobody is pointing (touch screens, idle)
    let idle;
    const drift = () => {
      if (!pointerActive) {
        t += 0.004;
        const r = host.getBoundingClientRect();
        set(r.width * (0.5 + 0.32 * Math.cos(t)), r.height * (0.45 + 0.22 * Math.sin(t * 1.3)));
      }
      idle = requestAnimationFrame(drift);
    };
    idle = requestAnimationFrame(drift);
    const onLeave = () => (pointerActive = false);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(idle);
    };
  }, [calm]);

  return <div ref={ref} className={`pattern-field${light ? ' light' : ''}`} aria-hidden="true" />;
}
