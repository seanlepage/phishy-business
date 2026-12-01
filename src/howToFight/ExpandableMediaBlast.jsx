import BettaFishSvg from './BettaFishSvg.jsx';
import BlastRevealSection from './BlastRevealSection.jsx';
import { SHARD_PIECES } from './howToFightContent.js';

export default function ExpandableMediaBlast({
  items,
  blastingItem,
  registerAnchor,
}) {
  const isBlueBlast = blastingItem?.theme === 'blue';

  return (
    <>
      {blastingItem && (
        <div className="media-death-blast-overlay" aria-hidden="true">
          <div className="swimming-fish-actor is-foreground-death media-blast-actor">
            <div className={`death-blast-stage ${isBlueBlast ? 'death-blast-blue' : ''}`}>
              <span className="death-blast-ring" />
              <span className="death-blast-flash" />
              <span className="dying-fish-foreground">
                <BettaFishSvg variant={isBlueBlast ? 'defender' : 'attacker'} isDead />
              </span>
              <svg className="fish-shards-svg" viewBox="0 0 200 160">
                {SHARD_PIECES.map((shard) => (
                  <path
                    key={shard.id}
                    d={shard.path}
                    className={`fish-shard ${isBlueBlast ? 'fish-shard-blue' : ''}`}
                    style={{
                      '--tx': shard.tx,
                      '--ty': shard.ty,
                      '--rot': shard.rot,
                    }}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div className="fight-expanded-list">
          {items.map((item) => (
            <BlastRevealSection
              key={item.id}
              anchorRef={(node) => registerAnchor(item.id, node)}
              visible
              theme={item.theme}
            >
              <section
                className="content-panel fight-card fight-expanded-card blast-reveal-card"
                aria-label={`Expanded view: ${item.title}`}
              >
                <div className="fight-expanded-header">
                  <h2>{item.title}</h2>
                  <p className="fight-expanded-desc">{item.description}</p>
                </div>
                <img
                  src={item.src}
                  alt={item.alt}
                  className="fight-expanded-img"
                />
              </section>
            </BlastRevealSection>
          ))}
        </div>
      )}
    </>
  );
}
