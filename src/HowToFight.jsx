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
  { id: 1, left: '12%', size: 18, delay: '0s', duration: '2.1s' },
  { id: 2, left: '26%', size: 28, delay: '0.25s', duration: '2.4s' },
  { id: 3, left: '41%', size: 14, delay: '0.45s', duration: '1.9s' },
  { id: 4, left: '55%', size: 34, delay: '0.1s', duration: '2.6s' },
  { id: 5, left: '68%', size: 22, delay: '0.35s', duration: '2.2s' },
  { id: 6, left: '83%', size: 26, delay: '0.15s', duration: '2.5s' },
  { id: 7, left: '91%', size: 16, delay: '0.5s', duration: '2.0s' },
];

const SHARD_PIECES = [
  { id: 'head', tx: '88px', ty: '-58px', rot: '42deg', path: 'M95,48 Q125,52 142,72 Q125,92 95,96 Z' },
  { id: 'top-fin', tx: '-15px', ty: '-85px', rot: '-38deg', path: 'M52,48 Q75,12 108,36 L95,52 Z' },
  { id: 'belly', tx: '30px', ty: '78px', rot: '54deg', path: 'M52,82 L95,90 L82,118 Q60,112 52,82 Z' },
  { id: 'tail-top', tx: '-92px', ty: '-48px', rot: '-62deg', path: 'M8,32 L48,64 L24,72 Z' },
  { id: 'tail-btm', tx: '-86px', ty: '64px', rot: '-46deg', path: 'M10,110 L48,76 L26,68 Z' },
  { id: 'core', tx: '-24px', ty: '22px', rot: '28deg', path: 'M48,52 L95,52 L95,88 L48,84 Z' },
];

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

      {/* Flowing tail fin */}
      <path
        d="M52,70 C28,30 6,22 4,48 C2,68 18,70 6,94 C10,118 34,108 52,76 Z"
        fill={`url(#${finGradientId})`}
        opacity="0.92"
      />
      {/* Dorsal fin */}
      <path
        d="M64,52 C68,18 106,16 120,46 C104,48 82,50 64,52 Z"
        fill={`url(#${finGradientId})`}
      />
      {/* Ventral fin */}
      <path
        d="M66,86 C74,122 106,124 116,90 C98,88 80,88 66,86 Z"
        fill={`url(#${finGradientId})`}
      />
      {/* Hook antenna on phishing attacker */}
      {isAttacker && (
        <path
          d="M142,56 C154,32 172,36 168,52 C166,60 158,58 160,51"
          fill="none"
          stroke="#ffd166"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {/* Main fish body */}
      <ellipse cx="102" cy="70" rx="50" ry="23" fill={`url(#${bodyGradientId})`} />
      {/* Gill detail */}
      <path
        d="M124,55 Q118,70 124,85"
        fill="none"
        stroke="rgba(255,255,255,0.38)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Eye: X when dead, angry brow when fighting */}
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
      {/* Mouth */}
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
  const [isDrowningIntro, setIsDrowningIntro] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  // First fish: takes damage, turns red, and shatters/breaks
  const [fish1Hits, setFish1Hits] = useState(0);
  const [fish1HitFlash, setFish1HitFlash] = useState(false);
  const [fish1PopupKey, setFish1PopupKey] = useState(0);

  // Second fish: swims away when scrolling down after first fish breaks; can be clicked to die
  const [fish2Hits, setFish2Hits] = useState(0);
  const [fish2HitFlash, setFish2HitFlash] = useState(false);
  const [fish2PopupKey, setFish2PopupKey] = useState(0);

  const isFish1Broken = fish1Hits >= FIRST_FISH_MAX_HP;
  const isFish2Dead = fish2Hits >= SECOND_FISH_MAX_HP;
  const isFish2Fleeing = isFish1Broken && scrollProgress > 0.34 && !isFish2Dead;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsDrowningIntro(false);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const progress = Math.min(Math.max(scrollTop / docHeight, 0), 1);
      setScrollProgress(progress);
      setHasScrolled(scrollTop > 70);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-card');
    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleFish1Click() {
    if (isFish1Broken) return;
    setFish1Hits((prev) => Math.min(prev + 1, FIRST_FISH_MAX_HP));
    setFish1PopupKey((prev) => prev + 1);
    setFish1HitFlash(true);
    window.setTimeout(() => setFish1HitFlash(false), 320);
  }

  function handleFish2Click() {
    if (isFish2Dead) return;
    // Before first fish breaks, clicking second fish deals 1 hit; while fleeing down the page, 2 hits or fatal click finishes it cleanly
    const step = isFish2Fleeing ? 2 : 1;
    setFish2Hits((prev) => Math.min(prev + step, SECOND_FISH_MAX_HP));
    setFish2PopupKey((prev) => prev + 1);
    setFish2HitFlash(true);
    window.setTimeout(() => setFish2HitFlash(false), 320);
  }

  const arenaTopPercent = 28 + scrollProgress * 44;

  return (
    <div className={`fight-page ${isDrowningIntro ? 'is-submerging' : 'is-underwater-ready'}`}>
      {/* Drowning intro animation when entering the page */}
      {isDrowningIntro && (
        <div className="drowning-intro" role="status" aria-live="polite">
          <div className="drowning-surface-wave" />
          <div className="drowning-bubbles" aria-hidden="true">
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
          <div className="drowning-caption">
            <span className="drowning-eyebrow">SPLASH!</span>
            <p>Sinking into the phishing tank...</p>
            <button
              type="button"
              className="drowning-skip"
              onClick={() => setIsDrowningIntro(false)}
            >
              Dive right in
            </button>
          </div>
        </div>
      )}

      {/* Background interactive fighting fishes layer visible as you scroll */}
      <div
        className={`fish-battle-bg ${hasScrolled ? 'is-active' : ''}`}
        aria-label="Interactive background phishing battle"
      >
        <div className="underwater-rays" aria-hidden="true" />

        <div
          className="fish-arena-track"
          style={{ top: `${arenaTopPercent}%` }}
        >
          {/* Fish 1: Phisher Betta (turns red, takes damage, shatters into pieces) */}
          <div
            className={[
              'battle-fish-slot',
              'fish-left-slot',
              !isFish1Broken && !isFish2Dead ? 'is-clashing' : '',
              isFish1Broken ? 'is-shattered' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {!isFish1Broken ? (
              <button
                type="button"
                className={`fish-fighter-btn fish-one ${fish1HitFlash ? 'is-hit' : ''} damage-level-${fish1Hits}`}
                onClick={handleFish1Click}
                style={{ '--damage-ratio': fish1Hits / FIRST_FISH_MAX_HP }}
                aria-label={`Attack Phisher Fish (${FIRST_FISH_MAX_HP - fish1Hits} health left)`}
                title="Click to strike the Phisher Fish!"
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
                    -20 DMG!
                  </span>
                )}

                <span className="fish-sprite-wrap">
                  <BettaFishSvg variant="attacker" />
                  {fish1Hits >= 2 && (
                    <svg className="fish-cracks-overlay" viewBox="0 0 180 140" aria-hidden="true">
                      <path d="M92,50 L102,68 L90,78 L108,90" />
                      {fish1Hits >= 3 && <path d="M118,54 L110,72 L124,84" />}
                      {fish1Hits >= 4 && <path d="M74,60 L88,72 L72,86" />}
                    </svg>
                  )}
                </span>

                <span className="fish-tag">
                  {fish1Hits === 0 ? 'Click Fish to Fight!' : `Phisher Fish (${FIRST_FISH_MAX_HP - fish1Hits} HP)`}
                </span>
              </button>
            ) : (
              <div className="fish-break-stage" role="status" aria-live="polite">
                <svg className="fish-shards-svg" viewBox="0 0 160 140" aria-hidden="true">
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
                <div className="fish-event-banner fish-broken-banner">
                  <strong>PHISHING LURE SHATTERED!</strong>
                  <span>You broke the bait! Scroll down — the accomplice fish is trying to swim away!</span>
                </div>
              </div>
            )}
          </div>

          {/* Spark clash indicator while both fishes are fighting */}
          {!isFish1Broken && !isFish2Dead && (
            <div className="clash-sparks" aria-hidden="true">
              <span>⚔️</span>
            </div>
          )}

          {/* Fish 2: Accomplice Fish (fights first, then swims away as you scroll down; click her to defeat) */}
          <div
            className={[
              'battle-fish-slot',
              'fish-right-slot',
              !isFish1Broken && !isFish2Dead ? 'is-clashing' : '',
              isFish2Fleeing ? 'is-swimming-away' : '',
              isFish2Dead ? 'is-dead' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <button
              type="button"
              className={[
                'fish-fighter-btn',
                'fish-two',
                fish2HitFlash ? 'is-hit' : '',
                isFish2Dead ? 'is-eliminated' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={handleFish2Click}
              disabled={isFish2Dead}
              style={{ '--damage-ratio': fish2Hits / SECOND_FISH_MAX_HP }}
              aria-label={
                isFish2Dead
                  ? 'Runaway Phish defeated'
                  : isFish2Fleeing
                    ? 'Runaway fish swimming away! Click her to stop the attack!'
                    : `Click second fighting fish (${SECOND_FISH_MAX_HP - fish2Hits} health left)`
              }
              title={
                isFish2Fleeing
                  ? 'She is swimming away! Click her!'
                  : 'Click to damage the second fish!'
              }
            >
              {!isFish2Dead && (
                <span className="fish-hp-bar" aria-hidden="true">
                  <span
                    className="fish-hp-fill"
                    style={{
                      width: `${((SECOND_FISH_MAX_HP - fish2Hits) / SECOND_FISH_MAX_HP) * 100}%`,
                    }}
                  />
                </span>
              )}

              {fish2PopupKey > 0 && !isFish2Dead && (
                <span key={fish2PopupKey} className="damage-float-tag">
                  HIT!
                </span>
              )}

              <span className="fish-sprite-wrap fish-facing-left">
                <BettaFishSvg variant="defender" isDead={isFish2Dead} />
              </span>

              {!isFish2Dead && (
                <span className="fish-tag">
                  {isFish2Fleeing
                    ? 'Swimming away! Click her!'
                    : isFish1Broken
                      ? 'Scroll down — she’s fleeing!'
                      : `Shadow Phish (${SECOND_FISH_MAX_HP - fish2Hits} HP)`}
                </span>
              )}
            </button>

            {isFish2Dead && (
              <div className="fish-event-banner fish-dead-banner" role="status" aria-live="polite">
                <strong>RUNAWAY PHISH DEFEATED!</strong>
                <span>No threat escaped! Reporting &amp; MFA eliminated the entire phishing attack.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <section
        className="fight-hero"
        style={{ backgroundImage: `url(${fishesVsImage})` }}
        aria-labelledby="page-title"
      >
        <div className="fight-hero-overlay">
          <h1 id="page-title">How to protect your organization from phishing</h1>
          <p>
            Scroll down to fight back — click the fighting fishes in the background to break the phishing attack!
          </p>
        </div>
      </section>

      <div className="fight-sections">
        <section className="content-panel fight-card reveal-card">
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

        <section className="content-panel fight-card reveal-card">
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

        <section className="content-panel fight-card reveal-card">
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
  );
}
