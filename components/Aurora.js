// Revontulet: soft northern lights for night skies. Pure CSS, still in Calm mode.
export default function Aurora({ className = '' }) {
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
