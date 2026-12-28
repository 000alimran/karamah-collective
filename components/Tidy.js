// Plus Jakarta Sans gives punctuation wide side bearings, which shows as a gap
// before commas and full stops at headline sizes. This pulls them in.
export default function tidy(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(/([.,;:!?’”])/);
  return parts.map((p, i) => (/^[.,;:!?’”]$/.test(p) ? <span className="pn" key={i}>{p}</span> : p));
}
