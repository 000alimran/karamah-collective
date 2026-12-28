// Iconified lo-fi scenes, one per program. Drawn in code (no stock imagery), stroke = currentColor.
const svg = { viewBox: '0 0 320 320', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', role: 'img' };

export function FajrScene({ label = 'An open book under a rising sun' }) {
  return (
    <svg {...svg} aria-label={label}>
      <g className="lofi-spin" opacity="0.5">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return <line key={i} x1={160 + Math.cos(a) * 70} y1={150 + Math.sin(a) * 70} x2={160 + Math.cos(a) * 92} y2={150 + Math.sin(a) * 92} />;
        })}
      </g>
      <circle cx="160" cy="150" r="52" className="lofi-pulse" fill="currentColor" fillOpacity="0.08" />
      <path d="M40 200h240" opacity="0.5" />
      <g className="lofi-float">
        <path className="lofi-draw" d="M70 230c30-14 62-14 90 6 28-20 60-20 90-6v40c-30-12-62-12-90 6-28-18-60-18-90-6z" fill="currentColor" fillOpacity="0.06" />
        <path d="M160 236v40" />
        <path d="M92 240c18-5 36-4 52 4M92 252c18-5 36-4 52 4M176 244c16-8 34-9 52-4M176 256c16-8 34-9 52-4" opacity="0.55" />
      </g>
    </svg>
  );
}

export function ManarahScene({ label = 'A mosque dome with a map pin and a path' }) {
  return (
    <svg {...svg} aria-label={label}>
      <path className="lofi-dash" d="M30 280 C 90 250, 120 290, 170 260 S 260 230, 300 250" opacity="0.6" />
      <g>
        <path className="lofi-draw" d="M100 250v-60c0-34 26-60 60-74 34 14 60 40 60 74v60z" fill="currentColor" fillOpacity="0.07" />
        <path d="M160 116v-18M154 98a6 6 0 0 0 12 0" />
        <path d="M140 250v-34a20 20 0 0 1 40 0v34" />
        <path d="M240 250v-110M232 140h16l-8-22z" />
        <path d="M80 250h180" />
      </g>
      <g className="lofi-float">
        <path d="M250 60c-16 0-28 12-28 27 0 21 28 47 28 47s28-26 28-47c0-15-12-27-28-27z" fill="currentColor" fillOpacity="0.12" />
        <circle cx="250" cy="87" r="9" />
      </g>
      <circle cx="250" cy="150" r="6" className="lofi-pulse" fill="currentColor" fillOpacity="0.3" stroke="none" />
    </svg>
  );
}

export function NeuroScene({ label = 'Different circles moving together in one orbit' }) {
  return (
    <svg {...svg} aria-label={label}>
      <circle cx="160" cy="160" r="110" opacity="0.25" />
      <circle cx="160" cy="160" r="70" opacity="0.35" strokeDasharray="3 8" />
      <g className="lofi-orbit">
        <circle cx="160" cy="50" r="16" fill="currentColor" fillOpacity="0.15" />
        <rect x="256" y="148" width="26" height="26" rx="6" />
        <path d="M60 172l14-24 14 24z" fill="currentColor" fillOpacity="0.1" />
      </g>
      <g className="lofi-orbit-rev">
        <circle cx="160" cy="90" r="8" fill="currentColor" />
        <circle cx="225" cy="190" r="10" />
        <rect x="90" y="186" width="16" height="16" rx="8" fill="currentColor" fillOpacity="0.2" />
      </g>
      <g className="lofi-pulse">
        <circle cx="160" cy="160" r="26" fill="currentColor" fillOpacity="0.12" />
        <path d="M150 160h20M160 150v20" />
      </g>
    </svg>
  );
}

export function JanazahScene({ label = 'A calm tree under a crescent moon' }) {
  return (
    <svg {...svg} aria-label={label}>
      <path d="M232 70a34 34 0 1 1-38 46 28 28 0 1 0 38-46z" fill="currentColor" fillOpacity="0.15" />
      {[[70, 60], [110, 96], [280, 140], [60, 150], [150, 50]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="currentColor" stroke="none" className="lofi-twinkle" style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
      <path d="M40 270h240" opacity="0.5" />
      <g className="lofi-sway">
        <path d="M160 270v-80M160 220l-22-18M160 206l20-16" />
        <path className="lofi-draw" d="M160 120c-40 0-62 28-62 56 0 22 18 34 62 34s62-12 62-34c0-28-22-56-62-56z" fill="currentColor" fillOpacity="0.08" />
      </g>
    </svg>
  );
}

export const scenesBySlug = {
  janazah: JanazahScene,
  manarah: ManarahScene,
  'fajr-journal-club': FajrScene,
  'neurodiverse-muslims': NeuroScene,
};
