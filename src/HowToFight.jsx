import { useEffect, useState } from 'react';
import fishesVsImage from '../image_2026-11-24_131126701.png';

const orgProtections = [
  'using trusted anti-phishing technology, such as the Canadian Internet Registration Authority (CIRA) Canadian Shield DNS resolver',
  'using anti-phishing software that aligns with the Domain-based Message Authentication, Reporting, and Conformance (DMARC) policy',
  'backing up information so that you have another copy',
  'applying software updates and patches',
  'blocking IP addresses, domain names and file types that are known to be malicious',
  'favouring in-person interactions, using cash and meeting in the office whenever possible; threat actors will try to find ways to avoid in-person interactions',
  'establishing protocols and procedures for your employees to verify and report suspicious communications internally',
  'using multi-factor authentication (MFA) on all systems, especially on shared corporate media accounts',
  'updating your organization’s incident response plan to include steps to take in response to a successful phishing attack',
];

const employeeProtections = [
  'remaining calm; phishing depends on creating a sense of urgency',
  'avoiding sending sensitive information by email or text',
  'reducing the amount of personal information they post online',
  'enabling a spam blocker in their mobile device application settings',
  'avoiding using any form of simplified contact response, such as clicking on hyperlinks, loading QR codes or replying to suspicious texts',
  'filtering spam emails (unsolicited junk emails sent in bulk)',
];

const verificationExamples = [
  'if they receive a call from their bank, hanging up and visiting or calling their local branch',
  'if they receive an email from their Internet service provider, contacting the service provider through their web form',
  'if they receive a text from a company or provider on their phone, responding by email from their computer',
];

const FIRST_FISH_MAX_HP = 5;
const SECOND_FISH_MAX_HP = 4;

const DROWNING_BUBBLES = [
  { id: 1, left: '6%', size: 16, delay: '0s', duration: '2.1s' },
  { id: 2, left: '14%', size: 28, delay: '0.2s', duration: '2.4s' },
  { id: 3, left: '23%', size: 14, delay: '0.45s', duration: '1.9s' },
  { id: 4, left: '34%', size: 36, delay: '0.1s', duration: '2.6s' },
  { id: 5, left: '43%', size: 20, delay: '0.35s', duration: '2.2s' },
  { id: 6, left: '52%', size: 30, delay: '0.15s', duration: '2.5s' },
  { id: 7, left: '61%', size: 18, delay: '0.5s', duration: '2.0s' },
  { id: 8, left: '72%', size: 34, delay: '0.25s', duration: '2.4s' },
  { id: 9, left: '81%', size: 22, delay: '0.05s', duration: '2.1s' },
  { id: 10, left: '90%', size: 26, delay: '0.4s', duration: '2.3s' },
  { id: 11, left: '19%', size: 24, delay: '0.6s', duration: '2.2s' },
  { id: 12, left: '66%', size: 15, delay: '0.55s', duration: '1.85s' },
];

const SHARD_PIECES = [
  { id: 'head', tx: '130px', ty: '-85px', rot: '52deg', path: 'M95,48 Q125,52 142,72 Q125,92 95,96 Z' },
  { id: 'top-fin', tx: '-24px', ty: '-125px', rot: '-44deg', path: 'M52,48 Q75,12 108,36 L95,52 Z' },
  { id: 'belly', tx: '48px', ty: '115px', rot: '64deg', path: 'M52,82 L95,90 L82,118 Q60,112 52,82 Z' },
  { id: 'tail-top', tx: '-135px', ty: '-72px', rot: '-72deg', path: 'M8,32 L48,64 L24,72 Z' },
  { id: 'tail-btm', tx: '-120px', ty: '95px', rot: '-54deg', path: 'M10,110 L48,76 L26,68 Z' },
  { id: 'core', tx: '-32px', ty: '34px', rot: '36deg', path: 'M48,52 L95,52 L95,88 L48,84 Z' },
];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function PlaceholderImage({ label }) {
  return (
    <div className="placeholder-image" role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

function BettaFishSvg({ variant, isDead = false }) {
  const isAttacker = variant === 'attacker';
  const bodyGradientId = isAttacker ? 'attacker-grad' : 'defender-grad';
  const finGradientId = isAttacker ? 'attacker-fin' : 'defender-fin';

  return (
    <svg viewBox="0 0 180 140" className="betta-svg" aria-hidden="true">
      <defs>
        <linearGradient id={bodyGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isAttacker ? '#e65c00' : '#1cb5e0'} />
          <stop offset="100%" stopColor={isAttacker ? '#991f00' : '#004e92'} />
        </linearGradient>
        <linearGradient id={finGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isAttacker ? '#ff8533' : '#56ccf2'} />
          <stop offset="100%" stopColor={isAttacker ? '#b32400' : '#19547b'} />
        </linearGradient>
      </defs>

      <path
        d="M52,70 C28,30 6,22 4,48 C2,68 18,70 6,94 C10,118 34,108 52,76 Z"
        fill={`url(#${finGradientId})`}
        opacity="0.92"
      />
      <path
        d="M64,52 C68,18 106,16 120,46 C104,48 82,50 64,52 Z"
        fill={`url(#${finGradientId})`}
      />
      <path
        d="M66,86 C74,122 106,124 116,90 C98,88 80,88 66,86 Z"
        fill={`url(#${finGradientId})`}
      />
      {isAttacker && (
        <path
          d="M142,56 C154,32 172,36 168,52 C166,60 158,58 160,51"
          fill="none"
          stroke="#ffd166"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      <ellipse cx="102" cy="70" rx="50" ry="23" fill={`url(#${bodyGradientId})`} />
      <path
        d="M124,55 Q118,70 124,85"
        fill="none"
        stroke="rgba(255,255,255,0.38)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {isDead ? (
        <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
          <line x1="132" y1="60" x2="142" y2="70" />
          <line x1="142" y1="60" x2="132" y2="70" />
        </g>
      ) : (
        <g>
          <circle cx="137" cy="64" r="5" fill="#fff" />
          <circle cx="139" cy="64" r="2.6" fill="#111" />
          <line
            x1="130"
            y1="56"
            x2="144"
            y2="60"
            stroke="#1a1a1a"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}
      <path
        d={isDead ? 'M146,78 Q151,74 152,79' : 'M146,75 L153,73'}
        stroke="#1a1a1a"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HowToFight() {
  const [showBubblesIntro, setShowBubblesIntro] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Fish 1 state: alive -> dying (swims to foreground & blasts) -> dead (instructions revealed)
  const [fish1Hits, setFish1Hits] = useState(0);
  const [fish1HitFlash, setFish1HitFlash] = useState(false);
  const [fish1PopupKey, setFish1PopupKey] = useState(0);
  const [fish1Phase, setFish1Phase] = useState('alive'); // 'alive' | 'dying' | 'dead'

  // Fish 2 state: alive -> dying (swims to foreground & blasts) -> dead (instructions revealed)
  const [fish2Hits, setFish2Hits] = useState(0);
  const [fish2HitFlash, setFish2HitFlash] = useState(false);
  const [fish2PopupKey, setFish2PopupKey] = useState(0);
  const [fish2Phase, setFish2Phase] = useState('alive'); // 'alive' | 'dying' | 'dead'

  // Random swimming coordinates (% of viewport)
  const [fish1Pos, setFish1Pos] = useState({ x: 20, y: 36, facing: 1 });
  const [fish2Pos, setFish2Pos] = useState({ x: 78, y: 60, facing: -1 });

  const isFish1Dead = fish1Phase === 'dead';
  const isFish2Dead = fish2Phase === 'dead';
  const hasSlightlyScrolled = scrollY > 30;
  const isFightZone = scrollProgress >= 0.28;
  const isFish2Fleeing = fish1Phase !== 'alive' && scrollProgress >= 0.42 && fish2Phase === 'alive';

  // Entry drowning bubbles only (no box/text)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubblesIntro(false);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, []);

  // Track scroll position & normalized progress
  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY || document.documentElement.scrollTop;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      setScrollY(currentY);
      setScrollProgress(Math.min(Math.max(currentY / docHeight, 0), 1));
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Random swimming when slightly scrolled, fighting when scrolled further, fleeing for Fish 2
  useEffect(() => {
    if (!hasSlightlyScrolled) return undefined;

    function updateSwimPositions() {
      if (fish1Phase === 'alive') {
        if (!isFightZone) {
          setFish1Pos((prev) => {
            const nextX = randomBetween(12, 82);
            const nextY = randomBetween(22, 76);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else {
          setFish1Pos({
            x: randomBetween(33, 41),
            y: randomBetween(42, 54),
            facing: 1,
          });
        }
      }

      if (fish2Phase === 'alive') {
        if (isFish2Fleeing) {
          setFish2Pos((prev) => {
            const nextX = randomBetween(14, 86);
            const nextY = randomBetween(20, 80);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else if (!isFightZone) {
          setFish2Pos((prev) => {
            const nextX = randomBetween(16, 86);
            const nextY = randomBetween(24, 78);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else {
          setFish2Pos({
            x: randomBetween(59, 67),
            y: randomBetween(42, 54),
            facing: -1,
          });
        }
      }
    }

    updateSwimPositions();
    const intervalMs = isFish2Fleeing ? 1200 : isFightZone ? 1100 : 1850;
    const interval = window.setInterval(updateSwimPositions, intervalMs);
    return () => window.clearInterval(interval);
  }, [hasSlightlyScrolled, isFightZone, isFish2Fleeing, fish1Phase, fish2Phase]);

  function handleFish1Click() {
    if (fish1Phase !== 'alive') return;
    const nextHits = Math.min(fish1Hits + 1, FIRST_FISH_MAX_HP);
    setFish1Hits(nextHits);
    setFish1PopupKey((prev) => prev + 1);
    setFish1HitFlash(true);
    window.setTimeout(() => setFish1HitFlash(false), 300);

    if (nextHits >= FIRST_FISH_MAX_HP) {
      setFish1Phase('dying');
      window.setTimeout(() => {
        setFish1Phase('dead');
      }, 1050);
    }
  }

  function handleFish2Click() {
    if (fish2Phase !== 'alive') return;
    const step = isFish2Fleeing ? 2 : 1;
    const nextHits = Math.min(fish2Hits + step, SECOND_FISH_MAX_HP);
    setFish2Hits(nextHits);
    setFish2PopupKey((prev) => prev + 1);
    setFish2HitFlash(true);
    window.setTimeout(() => setFish2HitFlash(false), 300);

    if (nextHits >= SECOND_FISH_MAX_HP) {
      setFish2Phase('dying');
      window.setTimeout(() => {
        setFish2Phase('dead');
      }, 1050);
    }
  }

  const fish1Style =
    fish1Phase === 'dying'
      ? { left: '50%', top: '48%' }
      : { left: `${fish1Pos.x}%`, top: `${fish1Pos.y}%` };

  const fish2Style =
    fish2Phase === 'dying'
      ? { left: '50%', top: '52%' }
      : { left: `${fish2Pos.x}%`, top: `${fish2Pos.y}%` };

  return (
    <div className={`fight-page ${showBubblesIntro ? 'is-submerging' : ''}`}>
      {/* Bubbles-only drowning animation on page open */}
      {showBubblesIntro && (
        <div className="drowning-bubbles-only" aria-hidden="true">
          {DROWNING_BUBBLES.map((bubble) => (
            <span
              key={bubble.id}
              className="drowning-bubble"
              style={{
                left: bubble.left,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                animationDelay: bubble.delay,
                animationDuration: bubble.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive background fishes: swim randomly on slight scroll, fight on deeper scroll, lunge to foreground & blast on death */}
      <div
        className={`fish-battle-bg ${hasSlightlyScrolled ? 'is-active' : ''}`}
        aria-label="Interactive background phishing fishes"
      >
        {/* Fish 1 */}
        {fish1Phase !== 'dead' && (
          <div
            className={[
              'swimming-fish-actor',
              'fish-one-actor',
              isFightZone && fish1Phase === 'alive' && fish2Phase === 'alive' ? 'is-fighting-left' : '',
              fish1Phase === 'dying' ? 'is-foreground-death' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={fish1Style}
          >
            {fish1Phase === 'dying' ? (
              <div className="death-blast-stage" aria-hidden="true">
                <span className="death-blast-ring" />
                <span className="death-blast-flash" />
                <svg className="fish-shards-svg" viewBox="0 0 160 140">
                  {SHARD_PIECES.map((shard) => (
                    <path
                      key={shard.id}
                      d={shard.path}
                      className="fish-shard"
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
                className={`fish-fighter-btn ${fish1HitFlash ? 'is-hit' : ''}`}
                onClick={handleFish1Click}
                style={{ '--damage-ratio': fish1Hits / FIRST_FISH_MAX_HP }}
                aria-label={`Attack first phishing fish (${FIRST_FISH_MAX_HP - fish1Hits} health left)`}
              >
                <span className="fish-hp-bar" aria-hidden="true">
                  <span
                    className="fish-hp-fill"
                    style={{
                      width: `${((FIRST_FISH_MAX_HP - fish1Hits) / FIRST_FISH_MAX_HP) * 100}%`,
                    }}
                  />
                </span>

                {fish1PopupKey > 0 && (
                  <span key={fish1PopupKey} className="damage-float-tag">
                    -20
                  </span>
                )}

                <span
                  className="fish-sprite-wrap"
                  style={{ '--facing': fish1Pos.facing }}
                >
                  <BettaFishSvg variant="attacker" />
                  {fish1Hits >= 2 && (
                    <svg className="fish-cracks-overlay" viewBox="0 0 180 140" aria-hidden="true">
                      <path d="M92,50 L102,68 L90,78 L108,90" />
                      {fish1Hits >= 3 && <path d="M118,54 L110,72 L124,84" />}
                      {fish1Hits >= 4 && <path d="M74,60 L88,72 L72,86" />}
                    </svg>
                  )}
                </span>
              </button>
            )}
          </div>
        )}

        {/* Clash indicator only when scrolled into the fight zone and both are alive */}
        {hasSlightlyScrolled && isFightZone && fish1Phase === 'alive' && fish2Phase === 'alive' && (
          <div className="clash-sparks" aria-hidden="true">
            <span>⚔️</span>
          </div>
        )}

        {/* Fish 2 */}
        {fish2Phase !== 'dead' && (
          <div
            className={[
              'swimming-fish-actor',
              'fish-two-actor',
              isFightZone && fish1Phase === 'alive' && fish2Phase === 'alive' ? 'is-fighting-right' : '',
              isFish2Fleeing ? 'is-fleeing' : '',
              fish2Phase === 'dying' ? 'is-foreground-death' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={fish2Style}
          >
            {fish2Phase === 'dying' ? (
              <div className="death-blast-stage death-blast-blue" aria-hidden="true">
                <span className="death-blast-ring" />
                <span className="death-blast-flash" />
                <span className="dying-fish-foreground">
                  <BettaFishSvg variant="defender" isDead />
                </span>
                <svg className="fish-shards-svg" viewBox="0 0 160 140">
                  {SHARD_PIECES.map((shard) => (
                    <path
                      key={shard.id}
                      d={shard.path}
                      className="fish-shard fish-shard-blue"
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
                className={`fish-fighter-btn ${fish2HitFlash ? 'is-hit' : ''}`}
                onClick={handleFish2Click}
                style={{ '--damage-ratio': fish2Hits / SECOND_FISH_MAX_HP }}
                aria-label={
                  isFish2Fleeing
                    ? 'Second fish swimming away! Click her to defeat her'
                    : `Attack second phishing fish (${SECOND_FISH_MAX_HP - fish2Hits} health left)`
                }
              >
                <span className="fish-hp-bar" aria-hidden="true">
                  <span
                    className="fish-hp-fill"
                    style={{
                      width: `${((SECOND_FISH_MAX_HP - fish2Hits) / SECOND_FISH_MAX_HP) * 100}%`,
                    }}
                  />
                </span>

                {fish2PopupKey > 0 && (
                  <span key={fish2PopupKey} className="damage-float-tag">
                    -25
                  </span>
                )}

                <span
                  className="fish-sprite-wrap"
                  style={{ '--facing': fish2Pos.facing }}
                >
                  <BettaFishSvg variant="defender" />
                  {fish2Hits >= 2 && (
                    <svg className="fish-cracks-overlay" viewBox="0 0 180 140" aria-hidden="true">
                      <path d="M90,52 L104,70 L92,84" />
                      {fish2Hits >= 3 && <path d="M116,56 L108,74 L122,86" />}
                    </svg>
                  )}
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      <section
        className="fight-hero"
        style={{ backgroundImage: `url(${fishesVsImage})` }}
        aria-labelledby="page-title"
      >
        <div className="fight-hero-overlay">
          <h1 id="page-title">How to protect your organization from phishing</h1>
          <p>Scroll down to see how to fight back</p>
        </div>
      </section>

      {/* Mostly empty arena below hero; How to Fight instructions burst out of each fish's death blast */}
      <div className="fight-sections">
        {isFish1Dead && (
          <section className="content-panel fight-card blast-reveal-card">
            <div className="fight-split">
              <div>
                <h2>Protecting your organization</h2>
                <p>
                  You can protect your organization’s information and infrastructure from phishing attacks by:
                </p>
                <ul>
                  {orgProtections.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <PlaceholderImage label="Example placeholder: Organization security controls (DNS, DMARC, MFA)" />
            </div>
          </section>
        )}

        {isFish2Dead && (
          <>
            <section className="content-panel fight-card blast-reveal-card">
              <div className="fight-split">
                <div>
                  <h2>Reducing employee risk</h2>
                  <p>
                    Your employees can reduce their risk of falling victim to a phishing attack by:
                  </p>
                  <ul>
                    {employeeProtections.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    <li>
                      verifying the sender’s legitimacy by contacting the sender through a separate channel, for example:
                      <ul>
                        {verificationExamples.map((example) => (
                          <li key={example}>{example}</li>
                        ))}
                      </ul>
                    </li>
                    <li>
                      avoiding SMS over the air, flash call (a near-instant dropped call that is automatically placed to a mobile number) and SMS as an MFA method
                    </li>
                  </ul>
                </div>
                <PlaceholderImage label="Example placeholder: Verifying suspicious messages on a separate channel" />
              </div>
            </section>

            <section className="content-panel fight-card blast-reveal-card">
              <div className="fight-split">
                <div>
                  <h2>Training and awareness</h2>
                  <p>
                    Employees should understand the importance of protecting their personal information and the organization’s information. Employees who are unaware of the signs of a social engineering attack might reveal information, whether sensitive or not. They may also unknowingly infect organizational devices, systems and networks.
                  </p>
                  <p>
                    Phishing attacks are less likely to be successful when your workforce is informed and has received training on how to handle personal information, such as privacy awareness training, and on cyber security best practices. Organizations should also conduct internal phishing simulations to enhance employees’ understanding of the risks. This will help employees detect and avoid phishing attacks in a safe environment.
                  </p>
                  <p>
                    Organizations can discuss smishing and vishing protection mechanisms with their telecommunications providers. Often, mobile network operators are better positioned to block attempts before these attempts reach users.
                  </p>
                </div>
                <PlaceholderImage label="Example placeholder: Phishing simulation and awareness training" />
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
