'use client';
import { values } from '@/lib/content';
import Reveal from './Reveal';
import { valueIcons } from './Icons';

export default function ValueTiles() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className="grid-4">
      {values.map((v, i) => {
        const Icon = valueIcons[i];
        return (
          <Reveal key={v.title} delay={i * 0.08} className="card value-tile" onPointerMove={onMove}>
            <span className="card-icon"><Icon /></span>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
