import BettaFishSvg from './BettaFishSvg.jsx';
import { SHARD_PIECES } from './howToFightContent.js';

export default function FishFighter({
  variant,
  actorClassName,
  phase,
  position,
  deathCenter,
  hits,
  maxHp,
  hitFlash,
  popupKey,
  damageLabel,
  isFighting,
  fightClassName,
  isFleeing = false,
  ariaLabel,
  onAttack,
}) {
  if (phase === 'dead') return null;

  const isBlue = variant === 'defender';
  const style =
    phase === 'dying'
      ? deathCenter
      : { left: `${position.x}%`, top: `${position.y}%` };

  const classes = [
    'swimming-fish-actor',
    actorClassName,
    isFighting ? fightClassName : '',
    isFleeing ? 'is-fleeing' : '',
    phase === 'dying' ? 'is-foreground-death' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {phase === 'dying' ? (
        <div
          className={`death-blast-stage ${isBlue ? 'death-blast-blue' : ''}`}
          aria-hidden="true"
        >
          <span className="death-blast-ring" />
          <span className="death-blast-flash" />
          <span className="dying-fish-foreground">
            <BettaFishSvg variant={variant} isDead />
          </span>
          <svg className="fish-shards-svg" viewBox="0 0 200 160">
            {SHARD_PIECES.map((shard) => (
              <path
                key={shard.id}
                d={shard.path}
                className={`fish-shard ${isBlue ? 'fish-shard-blue' : ''}`}
                style={{
                  '--tx': shard.tx,
                  '--ty': shard.ty,
                  '--rot': shard.rot,
                }}
              />
            ))}
          </svg>
        </div>
      ) : (
        <button
          type="button"
          className={`fish-fighter-btn ${hitFlash ? 'is-hit' : ''}`}
          onClick={onAttack}
          style={{ '--damage-ratio': hits / maxHp }}
          aria-label={ariaLabel}
        >
          <span className="fish-hp-bar" aria-hidden="true">
            <span
              className="fish-hp-fill"
              style={{ width: `${((maxHp - hits) / maxHp) * 100}%` }}
            />
          </span>

          {popupKey > 0 && (
            <span key={popupKey} className="damage-float-tag">
              {damageLabel}
            </span>
          )}

          <span className="fish-sprite-wrap" style={{ '--facing': position.facing }}>
            <BettaFishSvg variant={variant} />
            {hits >= 2 && (
              <svg className="fish-cracks-overlay" viewBox="0 0 220 165" aria-hidden="true">
                <path d="M118,62 L130,80 L116,92 L136,104" />
                {hits >= 3 && <path d="M150,64 L142,84 L158,98" />}
                {hits >= 4 && <path d="M92,70 L108,84 L90,98" />}
              </svg>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
