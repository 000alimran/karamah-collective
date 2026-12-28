'use client';
import { useRef } from 'react';

// Buttons lean gently toward the pointer.
export default function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current;
    if (!el || document.documentElement.dataset.calm === 'true') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <span ref={ref} className="magnetic" onPointerMove={move} onPointerLeave={leave} style={{ transition: 'transform .5s cubic-bezier(.22,1,.36,1)' }}>
      {children}
    </span>
  );
}
