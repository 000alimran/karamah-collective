'use client';
import { values } from '@/lib/content';
import Reveal from './Reveal';

export default function ValueTiles() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className="grid-4">
      {values.map((v, i) => (
        <Reveal key={v.title} delay={i * 0.08} className="card value-tile" onPointerMove={onMove}>
          <span className="value-index">0{i + 1}</span>
          <div>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
