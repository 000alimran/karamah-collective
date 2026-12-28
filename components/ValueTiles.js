'use client';
import { values } from '@/lib/content';
import Reveal from './Reveal';
import { Ar } from './Arch';

// Values as four arched doorways, each named in Arabic and English.
export default function ValueTiles() {
  return (
    <div className="values-arches">
      {values.map((v, i) => (
        <Reveal key={v.title} delay={i * 0.08} className="value-arch">
          <Ar className="value-ar">{v.ar}</Ar>
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
