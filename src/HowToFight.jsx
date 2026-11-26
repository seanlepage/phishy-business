import { useEffect, useId, useRef, useState } from 'react';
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
  { id: 'head', tx: '145px', ty: '-90px', rot: '56deg', path: 'M135,66 Q165,68 182,82 Q166,98 135,100 Z' },
  { id: 'dorsal', tx: '-20px', ty: '-130px', rot: '-46deg', path: 'M78,62 Q105,16 146,44 L132,64 Z' },
  { id: 'anal', tx: '52px', ty: '122px', rot: '64deg', path: 'M74,98 L138,104 L120,140 Q88,136 74,98 Z' },
  { id: 'tail-top', tx: '-148px', ty: '-78px', rot: '-72deg', path: 'M10,36 L68,78 L34,86 Z' },
  { id: 'tail-btm', tx: '-134px', ty: '102px', rot: '-54deg', path: 'M12,130 L68,90 L38,82 Z' },
  { id: 'core', tx: '-34px', ty: '36px', rot: '38deg', path: 'M68,66 L136,66 L136,100 L68,96 Z' },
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
  const uid = useId().replace(/:/g, '');
  const isCrimson = variant === 'attacker';

  const bodyGrad = `body-${uid}`;
  const finGrad = `fin-${uid}`;
  const finEdgeGrad = `fin-edge-${uid}`;
  const sheenGrad = `sheen-${uid}`;
  const scalePat = `scales-${uid}`;
  const bodyClip = `clip-${uid}`;

  const rayColor = isCrimson ? 'rgba(65, 4, 4, 0.42)' : 'rgba(120, 215, 255, 0.36)';
  const scaleStroke = isCrimson ? 'rgba(255, 165, 130, 0.24)' : 'rgba(130, 230, 255, 0.28)';

  return (
    <svg viewBox="0 0 220 165" className="betta-svg" aria-hidden="true">
      <defs>
        <linearGradient id={bodyGrad} x1="12%" y1="10%" x2="88%" y2="90%">
          {isCrimson ? (
            <>
              <stop offset="0%" stopColor="#d92b1a" />
              <stop offset="42%" stopColor="#9e110b" />
              <stop offset="78%" stopColor="#5c0707" />
              <stop offset="100%" stopColor="#350304" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#2684ff" />
              <stop offset="40%" stopColor="#0f3ea6" />
              <stop offset="78%" stopColor="#081c59" />
              <stop offset="100%" stopColor="#040d2e" />
            </>
          )}
        </linearGradient>

        <linearGradient id={finGrad} x1="0%" y1="15%" x2="100%" y2="85%">
          {isCrimson ? (
            <>
              <stop offset="0%" stopColor="#ff4d2e" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#c41912" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#690808" stopOpacity="0.96" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#48c6ff" stopOpacity="0.88" />
              <stop offset="48%" stopColor="#1452d6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0a1f6b" stopOpacity="0.96" />
            </>
          )}
        </linearGradient>

        <radialGradient id={finEdgeGrad} cx="65%" cy="50%" r="65%">
          {isCrimson ? (
            <>
              <stop offset="0%" stopColor="#850c08" stopOpacity="0.98" />
              <stop offset="72%" stopColor="#d92718" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ff6b4a" stopOpacity="0.62" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#0a2472" stopOpacity="0.98" />
              <stop offset="72%" stopColor="#1f75ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#6be0ff" stopOpacity="0.65" />
            </>
          )}
        </radialGradient>

        <linearGradient id={sheenGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>

        <pattern id={scalePat} width="9" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0,4 Q4.5,0 9,4 Q4.5,8 0,4"
            fill="none"
            stroke={scaleStroke}
            strokeWidth="0.9"
          />
        </pattern>

        <clipPath id={bodyClip}>
          <path d="M74,82 C92,62 126,55 158,60 C177,63 194,71 204,80 C197,89 182,97 162,101 C132,107 98,104 74,90 Z" />
        </clipPath>
      </defs>

      {/* Flowing Halfmoon Caudal (Tail) Fin */}
      <g className="betta-tail-fin">
        <path
          d="M80,82 C62,48 36,24 14,34 C4,40 12,56 8,68 C2,82 6,96 12,108 C6,122 18,136 34,132 C54,126 68,108 80,89 Z"
          fill={`url(#${finEdgeGrad})`}
        />
        <g stroke={rayColor} strokeWidth="1.25" fill="none" strokeLinecap="round">
          <path d="M78,83 Q48,54 18,38" />
          <path d="M78,84 Q46,64 12,52" />
          <path d="M78,85 Q44,74 9,70" />
          <path d="M78,86 Q44,85 8,86" />
          <path d="M78,87 Q46,96 12,103" />
          <path d="M78,88 Q50,108 18,120" />
          <path d="M78,89 Q58,116 32,128" />
        </g>
      </g>

      {/* Sweeping Dorsal Fin */}
      <g className="betta-dorsal-fin">
        <path
          d="M90,66 C86,36 106,12 134,14 C150,16 156,36 146,59 C128,59 108,61 90,66 Z"
          fill={`url(#${finGrad})`}
        />
        <g stroke={rayColor} strokeWidth="1.15" fill="none" strokeLinecap="round">
          <path d="M98,64 Q98,38 112,21" />
          <path d="M110,61 Q114,36 127,17" />
          <path d="M123,60 Q130,36 141,21" />
          <path d="M135,59 Q142,40 148,32" />
        </g>
      </g>

      {/* Long Flowing Anal (Bottom) Fin */}
      <g className="betta-anal-fin">
        <path
          d="M84,93 C84,126 102,150 132,150 C152,150 164,130 154,101 C132,105 106,104 84,93 Z"
          fill={`url(#${finGrad})`}
        />
        <g stroke={rayColor} strokeWidth="1.15" fill="none" strokeLinecap="round">
          <path d="M94,97 Q96,124 108,142" />
          <path d="M108,101 Q112,128 122,147" />
          <path d="M122,103 Q128,128 138,146" />
          <path d="M136,103 Q144,124 150,138" />
        </g>
      </g>

      {/* Pelvic (Ventral) Fins */}
      <path
        d="M158,100 C152,118 144,132 136,138 C148,136 162,124 170,98 Z"
        fill={`url(#${finGrad})`}
        opacity="0.92"
      />

      {/* Sculpted Fish Body */}
      <path
        d="M74,82 C92,62 126,55 158,60 C177,63 194,71 204,80 C197,89 182,97 162,101 C132,107 98,104 74,90 Z"
        fill={`url(#${bodyGrad})`}
      />

      {/* Iridescent Scale Pattern & Top-to-Bottom Depth Sheen */}
      <g clipPath={`url(#${bodyClip})`}>
        <rect x="70" y="52" width="140" height="58" fill={`url(#${scalePat})`} />
        <rect x="70" y="52" width="140" height="58" fill={`url(#${sheenGrad})`} />
      </g>

      {/* Flared Gill Operculum / Betta Fighting Beard */}
      <path
        d="M166,64 C156,74 156,90 166,99"
        fill="none"
        stroke="rgba(0, 0, 0, 0.45)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M169,66 C160,75 160,89 169,97"
        fill="none"
        stroke={isCrimson ? 'rgba(255, 130, 100, 0.45)' : 'rgba(110, 225, 255, 0.5)'}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Translucent Fluttering Pectoral Fin */}
      <path
        className="betta-pectoral-fin"
        d="M156,84 C144,82 132,90 130,101 C140,103 152,98 158,90 Z"
        fill={isCrimson ? 'rgba(255, 130, 105, 0.45)' : 'rgba(130, 225, 255, 0.48)'}
        stroke={isCrimson ? 'rgba(255, 200, 180, 0.35)' : 'rgba(210, 248, 255, 0.4)'}
        strokeWidth="0.9"
      />

      {/* Mouth / Jaw Contour */}
      <path
        d="M204,80 Q196,82 190,85"
        fill="none"
        stroke="rgba(10, 5, 5, 0.65)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Realistic Layered Eye */}
      {isDead ? (
        <g>
          <circle cx="182" cy="76" r="6.2" fill="#cbd5e1" opacity="0.85" />
          <g stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round">
            <line x1="178" y1="72" x2="186" y2="80" />
            <line x1="186" y1="72" x2="178" y2="80" />
          </g>
        </g>
      ) : (
        <g>
          <circle cx="182" cy="76" r="6.5" fill="#0d0d0d" />
          <circle cx="182" cy="76" r="5.2" fill={isCrimson ? '#d9822b' : '#58c4ff'} />
          <circle cx="183" cy="76" r="3.4" fill="#080808" />
          <circle cx="184.5" cy="74.2" r="1.5" fill="#ffffff" />
          <circle cx="180.8" cy="77.8" r="0.7" fill="rgba(255,255,255,0.7)" />
        </g>
      )}
    </svg>
  );
}

export default function HowToFight() {
  const [showBubblesIntro, setShowBubblesIntro] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Fish 1 state: alive -> dying (swims to foreground & blasts) -> dead
  const [fish1Hits, setFish1Hits] = useState(0);
  const [fish1HitFlash, setFish1HitFlash] = useState(false);
  const [fish1PopupKey, setFish1PopupKey] = useState(0);
  const [fish1Phase, setFish1Phase] = useState('alive'); // 'alive' | 'dying' | 'dead'
  const [showOrgFromBlast, setShowOrgFromBlast] = useState(false);

  // Fish 2 state: alive -> dying (swims to foreground & blasts) -> dead
  const [fish2Hits, setFish2Hits] = useState(0);
  const [fish2HitFlash, setFish2HitFlash] = useState(false);
  const [fish2PopupKey, setFish2PopupKey] = useState(0);
  const [fish2Phase, setFish2Phase] = useState('alive'); // 'alive' | 'dying' | 'dead'
  const [showEmployeeFromBlast, setShowEmployeeFromBlast] = useState(false);

  // Refs so camera can smoothly follow each fish's death blast directly to the revealed text
  const orgSectionRef = useRef(null);
  const employeeSectionRef = useRef(null);

  // Swimming coordinates (% of viewport)
  const [fish1Pos, setFish1Pos] = useState({ x: 20, y: 36, facing: 1 });
  const [fish2Pos, setFish2Pos] = useState({ x: 78, y: 60, facing: -1 });

  const hasSlightlyScrolled = scrollY > 30;
  const isFightZone = scrollProgress >= 0.28;
  const isFish2Fleeing = fish1Phase !== 'alive' && scrollProgress >= 0.42 && fish2Phase === 'alive';

  // Entry drowning bubbles only
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubblesIntro(false);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, []);

  // Track scroll position & progress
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

  // Random swimming on slight scroll; aggressive charging at each other in fight zone; fleeing for Fish 2
  useEffect(() => {
    if (!hasSlightlyScrolled) return undefined;

    function updateSwimPositions() {
      const fightY = randomBetween(42, 56);

      if (fish1Phase === 'alive') {
        if (!isFightZone) {
          setFish1Pos((prev) => {
            const nextX = randomBetween(12, 82);
            const nextY = randomBetween(22, 76);
            return { x: nextX, y: nextY, facing: nextX >= prev.x ? 1 : -1 };
          });
        } else {
          // Aggressively swim right up against Fish 2
          setFish1Pos({
            x: randomBetween(40, 46),
            y: fightY + randomBetween(-3, 3),
            facing: 1,
          });
        }
      }

      if (fish2Phase === 'alive') {
        if (isFish2Fleeing) {
          setFish2Pos((prev) => {
            const nextX = randomBetween(12, 88);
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
          // Aggressively swim right up against Fish 1
          setFish2Pos({
            x: randomBetween(54, 60),
            y: fightY + randomBetween(-3, 3),
            facing: -1,
          });
        }
      }
    }

    updateSwimPositions();
    const intervalMs = isFish2Fleeing ? 1150 : isFightZone ? 650 : 1850;
    const interval = window.setInterval(updateSwimPositions, intervalMs);
    return () => window.clearInterval(interval);
  }, [hasSlightlyScrolled, isFightZone, isFish2Fleeing, fish1Phase, fish2Phase]);

  function followCameraTo(ref) {
    window.requestAnimationFrame(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function damageFish1(amount = 1) {
    setFish1Hits((prev) => Math.min(prev + amount, FIRST_FISH_MAX_HP));
    setFish1PopupKey((prev) => prev + 1);
    setFish1HitFlash(true);
    window.setTimeout(() => setFish1HitFlash(false), 300);
  }

  function damageFish2(amount = 1) {
    setFish2Hits((prev) => Math.min(prev + amount, SECOND_FISH_MAX_HP));
    setFish2PopupKey((prev) => prev + 1);
    setFish2HitFlash(true);
    window.setTimeout(() => setFish2HitFlash(false), 300);
  }

  // Transition to dying when HP hits 0 (whether from auto-fight or user clicks)
  useEffect(() => {
    if (fish1Phase === 'alive' && fish1Hits >= FIRST_FISH_MAX_HP) {
      setFish1Phase('dying');
    }
  }, [fish1Hits, fish1Phase]);

  useEffect(() => {
    if (fish2Phase === 'alive' && fish2Hits >= SECOND_FISH_MAX_HP) {
      setFish2Phase('dying');
    }
  }, [fish2Hits, fish2Phase]);

  // Run Fish 1 foreground death blast & camera-follow text drop while in 'dying' phase
  useEffect(() => {
    if (fish1Phase !== 'dying') return undefined;
    const revealTimer = window.setTimeout(() => {
      setShowOrgFromBlast(true);
      followCameraTo(orgSectionRef);
    }, 560);
    const deadTimer = window.setTimeout(() => {
      setFish1Phase('dead');
    }, 1100);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(deadTimer);
    };
  }, [fish1Phase]);

  // Run Fish 2 foreground death blast & camera-follow text drop while in 'dying' phase
  useEffect(() => {
    if (fish2Phase !== 'dying') return undefined;
    const revealTimer = window.setTimeout(() => {
      setShowEmployeeFromBlast(true);
      followCameraTo(employeeSectionRef);
    }, 560);
    const deadTimer = window.setTimeout(() => {
      setFish2Phase('dead');
    }, 1100);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(deadTimer);
    };
  }, [fish2Phase]);

  // Auto-fight: while fighting, both fishes lose HP on their own and eventually die & drop text
  useEffect(() => {
    if (!hasSlightlyScrolled) return undefined;

    if (isFightZone && fish1Phase === 'alive' && fish2Phase === 'alive') {
      let tick = 0;
      const fightInterval = window.setInterval(() => {
        tick += 1;
        // Trade blows so both visibly take damage and Fish 1 naturally drops first
        if (tick % 3 === 0) {
          damageFish2(1);
        } else {
          damageFish1(1);
        }
      }, 1200);
      return () => window.clearInterval(fightInterval);
    }

    // After Fish 1 dies and Fish 2 flees, she continues losing HP from battle wounds until she drops the remaining text
    if (isFish2Fleeing) {
      const fleeInterval = window.setInterval(() => {
        damageFish2(1);
      }, 1750);
      return () => window.clearInterval(fleeInterval);
    }

    return undefined;
  }, [hasSlightlyScrolled, isFightZone, isFish2Fleeing, fish1Phase, fish2Phase]);

  function handleFish1Click() {
    if (fish1Phase !== 'alive') return;
    damageFish1(1);
  }

  function handleFish2Click() {
    if (fish2Phase !== 'alive') return;
    damageFish2(isFish2Fleeing ? 2 : 1);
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

      {/* Interactive realistic fighting fishes */}
      <div
        className={`fish-battle-bg ${hasSlightlyScrolled ? 'is-active' : ''}`}
        aria-label="Interactive background phishing fishes"
      >
        {/* Fish 1 (Crimson Betta) */}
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
                <span className="dying-fish-foreground">
                  <BettaFishSvg variant="attacker" isDead />
                </span>
                <svg className="fish-shards-svg" viewBox="0 0 200 160">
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
                    <svg className="fish-cracks-overlay" viewBox="0 0 220 165" aria-hidden="true">
                      <path d="M118,62 L130,80 L116,92 L136,104" />
                      {fish1Hits >= 3 && <path d="M150,64 L142,84 L158,98" />}
                      {fish1Hits >= 4 && <path d="M92,70 L108,84 L90,98" />}
                    </svg>
                  )}
                </span>
              </button>
            )}
          </div>
        )}

        {/* Fish 2 (Cobalt Blue Betta) */}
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
                <svg className="fish-shards-svg" viewBox="0 0 200 160">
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
                    <svg className="fish-cracks-overlay" viewBox="0 0 220 165" aria-hidden="true">
                      <path d="M116,64 L132,82 L118,98" />
                      {fish2Hits >= 3 && <path d="M148,66 L140,86 L156,100" />}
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

      {/* Mostly empty scrollable space below hero; camera follows each fish's death blast directly to its revealed instructions */}
      <div className="fight-sections">
        <div ref={orgSectionRef} className="blast-anchor-zone">
          {showOrgFromBlast && (
            <div className="blast-origin-wrapper blast-origin-crimson">
              <span className="card-blast-ring" aria-hidden="true" />
              <span className="card-blast-glow" aria-hidden="true" />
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
            </div>
          )}
        </div>

        <div ref={employeeSectionRef} className="blast-anchor-zone">
          {showEmployeeFromBlast && (
            <div className="blast-origin-wrapper blast-origin-blue">
              <span className="card-blast-ring" aria-hidden="true" />
              <span className="card-blast-glow" aria-hidden="true" />
              <div className="blast-reveal-stack">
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

                <section className="content-panel fight-card blast-reveal-card blast-reveal-delay">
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
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
