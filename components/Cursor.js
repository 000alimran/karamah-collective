'use client';
import { useEffect, useRef } from 'react';
import { useCalm } from './CalmProvider';

export default function Cursor() {
  const ref = useRef(null);
  const { calm } = useCalm();

  useEffect(() => {
    const el = ref.current;
    if (!el || calm) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const hot = e.target.closest?.('a, button, [data-cursor]');
      el.classList.toggle('hover', !!hot);
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [calm]);

  if (calm) return null;
  return <div ref={ref} className="cursor-dot" aria-hidden="true" />;
}
