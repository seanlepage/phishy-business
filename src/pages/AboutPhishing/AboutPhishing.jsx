import { useEffect, useRef, useState } from 'react';
import {
  DEPTH_ZONES,
  MARINE_SNOW,
  MAX_DEPTH_METRES,
  afterTheClick,
  depthResources,
  hookSteps,
  persuasionLevers,
  phishingForms,
  redFlags,
} from './aboutPhishingContent.js';
import './aboutPhishing.css';

function getZone(progress) {
  return DEPTH_ZONES.find((zone) => progress < zone.endsAt) ?? DEPTH_ZONES[DEPTH_ZONES.length - 1];
}

function zoneMarker(zone, label) {
  return (
    <p className="zone-marker">
      <span className="zone-marker-dot" aria-hidden="true" />
      {zone.name} · {zone.range} · {label}
    </p>
  );
}

export default function AboutPhishing() {
  const pageRef = useRef(null);
  const readoutRef = useRef(null);
  const [zone, setZone] = useState(DEPTH_ZONES[0]);

  useEffect(() => {
    let frame = 0;

    function updateDepth() {
      frame = 0;
      const page = pageRef.current;
      if (!page) return;

      const travel = page.offsetHeight - window.innerHeight;
      const passed = -page.getBoundingClientRect().top;
      const progress = travel > 0 ? Math.min(Math.max(passed / travel, 0), 1) : 0;

      page.style.setProperty('--depth', progress.toFixed(4));

      if (readoutRef.current) {
        const metres = Math.round(progress * MAX_DEPTH_METRES);
        readoutRef.current.textContent = `${metres.toLocaleString('en-CA')} m`;
      }

      const nextZone = getZone(progress);
      setZone((previous) => (previous.key === nextZone.key ? previous : nextZone));
    }

    function handleScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateDepth);
    }

    updateDepth();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const [sunlight, twilight, midnight, abyssal, hadal] = DEPTH_ZONES;

  return (
    <div className="about-page" ref={pageRef}>
      <div className="about-depth" aria-hidden="true">
        <div className="about-depth-water" />
        <div className="about-depth-abyss" />
        <div className="about-depth-rays">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="about-depth-surface" />
        <div className="about-depth-snow">
          {MARINE_SNOW.map((flake) => (
            <span
              key={flake.id}
              className="marine-snow"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
                '--drift': flake.drift,
              }}
            />
          ))}
        </div>

        <div className="about-depth-life">
          <svg className="depth-jelly" viewBox="0 0 120 150" aria-hidden="true">
            <path
              d="M10 58C10 26 33 6 60 6s50 20 50 52c0 10-8 14-20 14H30c-12 0-20-4-20-14Z"
              fill="currentColor"
            />
            <path
              d="M34 70c0 22-6 32-14 44M50 72c0 26-2 36-4 50M66 72c0 26 2 36 4 50M82 70c0 22 6 32 14 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <svg className="depth-school" viewBox="0 0 220 120" aria-hidden="true">
            <path d="M18 34c14-14 40-14 54 0-14 14-40 14-54 0Zm54 0 20-12v24Z" fill="currentColor" />
            <path d="M96 62c10-10 28-10 38 0-10 10-28 10-38 0Zm38 0 14-8v16Z" fill="currentColor" />
            <path d="M120 22c10-10 28-10 38 0-10 10-28 10-38 0Zm38 0 14-8v16Z" fill="currentColor" />
            <path d="M64 94c10-10 28-10 38 0-10 10-28 10-38 0Zm38 0 14-8v16Z" fill="currentColor" />
          </svg>

          <svg className="depth-angler" viewBox="0 0 210 150" aria-hidden="true">
            <path
              d="M34 54c22-26 84-32 116-6 12 10 14 30 2 42-22 22-84 26-110 2-12-12-18-26-8-38Z"
              fill="currentColor"
            />
            <path d="M152 62 200 34l-8 46Z" fill="currentColor" />
            <path d="M36 60 4 66l28 16Z" fill="currentColor" />
            <path d="M70 44l6-20 16 14Z" fill="currentColor" />
            <path d="M104 38l8-18 14 16Z" fill="currentColor" />
            <path d="M62 84c16 8 34 10 52 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <circle className="angler-lure" cx="46" cy="18" r="6" fill="#ffe9a1" />
            <path d="M52 28c8-14 4-18-4-22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        <div className="about-depth-vignette" />
      </div>

      <aside className="depth-meter" aria-hidden="true">
        <span className="depth-meter-label">Depth</span>
        <span className="depth-meter-value" ref={readoutRef}>
          0 m
        </span>
        <div className="depth-meter-track">
          <span className="depth-meter-marker" />
        </div>
        <span className="depth-meter-zone">{zone.name}</span>
      </aside>

      <div className="about-content">
        <header className="about-hero">
          <p className="about-eyebrow">Section 01 · Learn</p>
          <h1 id="page-title">About phishing</h1>
          <p className="about-lede">
            Phishing looks harmless from the surface. Every scroll takes you a little deeper into how the hook is
            built, and how to spot it before it catches you.
          </p>
          <p className="about-scroll-cue">
            Scroll to descend <span aria-hidden="true">↓</span>
          </p>
        </header>

        <section className="about-section" aria-labelledby="what-it-is">
          {zoneMarker(sunlight, 'Still in the light')}
          <div className="about-card">
            <h2 id="what-it-is">Phishing is social engineering with a return address</h2>
            <p>
              A phishing message pretends to come from someone you already trust — a bank, a courier, your school,
              your boss — and asks you to do one small thing: sign in, confirm a code, open an attachment, or pay a
              bill.
            </p>
            <p>
              Nothing is hacked in the usual sense. The attack targets a decision. If the message makes one click feel
              reasonable, the rest is just follow-through.
            </p>
            <div className="about-grid">
              <div className="about-tile">
                <h3>What they want</h3>
                <p>Passwords, one-time codes, and the session that comes with them.</p>
              </div>
              <div className="about-tile">
                <h3>What else they want</h3>
                <p>A foothold on a device, a payment, or a reply that confirms you are real.</p>
              </div>
              <div className="about-tile">
                <h3>What it costs</h3>
                <p>Accounts, money, and in a workplace, access to everything your account can reach.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" aria-labelledby="the-hook">
          {zoneMarker(twilight, 'Light begins to fade')}
          <div className="about-card">
            <h2 id="the-hook">Anatomy of a hook</h2>
            <p>Almost every phishing attempt is built from the same four parts. Once you can name them, they stand out.</p>
            <ol className="about-steps">
              {hookSteps.map((step) => (
                <li key={step.id} className="about-step">
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about-section" aria-labelledby="kinds" aria-describedby="kinds-note">
          {zoneMarker(twilight, 'A school of tactics')}
          <div className="about-card">
            <h2 id="kinds">The same trick, wearing different colours</h2>
            <p id="kinds-note">
              Phishing is a family of attacks, not a single format. The delivery changes; the ask rarely does.
            </p>
            <div className="about-grid">
              {phishingForms.map((form) => (
                <div key={form.id} className="about-tile">
                  <h3>{form.name}</h3>
                  <p>{form.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" aria-labelledby="red-flags">
          {zoneMarker(midnight, 'The midnight zone')}
          <div className="about-card">
            <h2 id="red-flags">Eight things worth stopping for</h2>
            <p>No single flag proves a message is fake. Two together are enough to slow all the way down.</p>
            <ul className="about-flags">
              {redFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
            <p className="about-aside">
              Haste is the attack. If a message needs an answer in the next ten minutes, it can usually wait for a
              phone call to a number you looked up yourself.
            </p>
          </div>
        </section>

        <section className="about-section" aria-labelledby="why-it-works">
          {zoneMarker(abyssal, 'The abyssal zone')}
          <div className="about-card">
            <h2 id="why-it-works">Why careful people still get caught</h2>
            <p>
              Phishing is tuned to the way attention works, not to how much you know about security. These are the
              levers it pulls.
            </p>
            <div className="about-grid about-grid-two">
              {persuasionLevers.map((lever) => (
                <div key={lever.id} className="about-tile">
                  <h3>{lever.name}</h3>
                  <p>{lever.text}</p>
                </div>
              ))}
            </div>
            <p className="about-aside">
              Being caught once does not mean you were careless. A message only has to match a busy afternoon.
            </p>
          </div>
        </section>

        <section className="about-section" aria-labelledby="if-you-clicked">
          {zoneMarker(hadal, 'The trench floor')}
          <div className="about-card">
            <h2 id="if-you-clicked">If you think you took the bait</h2>
            <p>Report it early. The first hour matters far more than getting the story right.</p>
            <ol className="about-steps about-steps-plain">
              {afterTheClick.map((step) => (
                <li key={step} className="about-step">
                  <div>
                    <p>{step}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="about-actions">
              <a className="about-button about-button-primary" href="#how-to-fight">
                Learn how to fight back <span aria-hidden="true">→</span>
              </a>
              <a className="about-button about-button-secondary" href="#generate-email">
                See how one is built
              </a>
            </div>
          </div>
        </section>

        <section className="about-section about-finish" aria-labelledby="sources">
          <div className="about-card about-card-dark">
            <p className="zone-marker zone-marker-dark">
              <span className="zone-marker-dot" aria-hidden="true" />
              10,900 m · The bottom
            </p>
            <h2 id="sources">You reached the bottom of the trench</h2>
            <p>
              That is as deep as it goes. Everything above is survivable if you check the sender, check the link, and
              check with a person on a channel you chose.
            </p>
            <ul className="about-sources">
              {depthResources.map((resource) => (
                <li key={resource.href}>
                  <a href={resource.href} target="_blank" rel="noreferrer">
                    {resource.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="about-button about-button-ghost"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Return to the surface <span aria-hidden="true">↑</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
