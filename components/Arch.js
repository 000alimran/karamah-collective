'use client';
import { motion } from 'framer-motion';

// The arch is Karamah's atomic unit (Brand Guidelines v1.0, pages 44 to 48):
// the rounded "M" of the wordmark, repeated, becomes a row of open doorways.
export function archPath(x, y, w, h) {
  const r = w / 2;
  return `M${x} ${y + h} L${x} ${y + r} A${r} ${r} 0 0 1 ${x + w} ${y + r} L${x + w} ${y + h}`;
}

// A row of arches that draws itself when it comes into view. Used between sections.
export function ArchRow({ count = 24, className = '', tone = 'ink' }) {
  const w = 40;
  const gap = 14;
  const h = 46;
  const width = count * (w + gap);
  return (
    <div className={`arch-row arch-row-${tone} ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${h + 8}`} preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: count }, (_, i) => (
          <motion.path
            key={i}
            d={archPath(i * (w + gap) + gap / 2, 4, w, h)}
            fill="none"
            strokeWidth="9"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.9, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </svg>
    </div>
  );
}

// A photo shown through an arched window, like a mihrab.
export function ArchFrame({ photo, className = '', children, priority = false, sizes = 900 }) {
  return (
    <figure className={`arch-frame ${className}`}>
      <img
        src={`${photo.src}&w=${sizes}`}
        srcSet={`${photo.src}&w=${Math.round(sizes / 2)} ${Math.round(sizes / 2)}w, ${photo.src}&w=${sizes} ${sizes}w, ${photo.src}&w=${sizes * 2} ${sizes * 2}w`}
        sizes={`(max-width: 860px) 90vw, ${Math.round(sizes / 2)}px`}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
      {children}
    </figure>
  );
}

// Big Arabic word set in the Kufi face, always with an English twin nearby for readers.
export function Ar({ children, className = '' }) {
  return (
    <span className={`ar ${className}`} lang="ar" dir="rtl">
      {children}
    </span>
  );
}
