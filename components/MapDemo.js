'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Illustration only: shows how Manarah filters work. No real places or locations.
const CATS = [
  { id: 'all', label: 'All' },
  { id: 'mosque', label: 'Mosques' },
  { id: 'prayer', label: 'Prayer spaces' },
  { id: 'food', label: 'Halal food' },
  { id: 'service', label: 'Services' },
];
const COLORS = { mosque: '#F9F8F2', prayer: '#B8D3D8', food: '#7FB8D6', service: '#D9D2F2' };

function seeded(i) {
  const x = Math.sin(i * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}
const POINTS = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  cat: ['mosque', 'prayer', 'food', 'service'][i % 4],
  x: 8 + seeded(i) * 84,
  y: 10 + seeded(i + 100) * 78,
}));

export default function MapDemo() {
  const [cat, setCat] = useState('all');
  const shown = POINTS.filter((p) => cat === 'all' || p.cat === cat);
  return (
    <div className="map-demo">
      <div className="map-chips" role="group" aria-label="Filter places">
        {CATS.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="map-canvas">
        <svg viewBox="0 0 100 62.5" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 44 C 18 40, 26 52, 44 47 S 70 36, 100 42 L100 62.5 L0 62.5Z" fill="rgba(0,115,165,0.28)" />
          <path d="M0 20 L100 34 M30 0 L42 62.5 M70 0 L62 62.5 M0 52 L100 14" stroke="rgba(249,248,242,0.08)" strokeWidth="0.4" fill="none" />
        </svg>
        <AnimatePresence>
          {shown.map((p, i) => (
            <motion.span
              key={p.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, delay: i * 0.012 }}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: 12,
                height: 12,
                marginLeft: -6,
                marginTop: -6,
                borderRadius: '50% 50% 50% 0',
                transform: 'rotate(-45deg)',
                background: COLORS[p.cat],
                boxShadow: '0 0 0 5px rgba(249,248,242,0.08)',
              }}
            />
          ))}
        </AnimatePresence>
      </div>
      <p className="map-caption">Illustration of how filtering works. Open Manarah for real, community-verified places.</p>
    </div>
  );
}
