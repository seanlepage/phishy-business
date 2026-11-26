export default function BlastRevealSection({
  anchorRef,
  visible,
  theme = 'crimson',
  children,
}) {
  return (
    <div ref={anchorRef} className="blast-anchor-zone">
      {visible && (
        <div className={`blast-origin-wrapper blast-origin-${theme}`}>
          <span className="card-blast-ring" aria-hidden="true" />
          <span className="card-blast-glow" aria-hidden="true" />
          {children}
        </div>
      )}
    </div>
  );
}
