// Line icons in the spirit of the Karamah core icon family (guideline p37-41):
// simple geometric forms, one stroke weight, rounded ends.
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const IconLeaf = () => (
  <svg {...base}><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l7-7" /></svg>
);
export const IconPin = () => (
  <svg {...base}><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></svg>
);
export const IconBook = () => (
  <svg {...base}><path d="M3.5 5.5c3-1 6-1 8.5 1 2.5-2 5.5-2 8.5-1v13c-3-1-6-1-8.5 1-2.5-2-5.5-2-8.5-1z" /><path d="M12 6.5v13" /></svg>
);
export const IconCircles = () => (
  <svg {...base}><circle cx="9" cy="10" r="5" /><circle cx="15" cy="10" r="5" /><circle cx="12" cy="15" r="5" /></svg>
);
export const IconHands = () => (
  <svg {...base}><path d="M4 13l3.5-3.5a2 2 0 0 1 2.8 0L12 11l1.7-1.5a2 2 0 0 1 2.8 0L20 13" /><path d="M4 13l5 5h6l5-5" /><path d="M12 4v3M8.5 5l1 2M15.5 5l-1 2" /></svg>
);
export const IconShield = () => (
  <svg {...base}><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>
);
export const IconLight = () => (
  <svg {...base}><path d="M9 17h6M10 20h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></svg>
);
export const IconUsers = () => (
  <svg {...base}><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><circle cx="17" cy="9" r="2.4" /><path d="M16 14c2.6 0 4.4 1.6 5 4" /></svg>
);
export const IconHeart = () => (
  <svg {...base}><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></svg>
);
export const IconSound = ({ on }) => (
  <svg {...base} width={15} height={15}>
    <path d="M4 9.5h3l4-3.5v12l-4-3.5H4z" />
    {on ? <path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
  </svg>
);
export const IconMoon = () => (
  <svg {...base} width={15} height={15}><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" /></svg>
);

export const needIcons = { loss: IconLeaf, find: IconPin, belong: IconBook, neuro: IconCircles, help: IconHands };
export const valueIcons = [IconShield, IconLight, IconUsers, IconHeart];
