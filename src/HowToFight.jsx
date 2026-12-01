import { useEffect, useRef, useState } from 'react';
import dnsDmarcDiagram from '../assets/dns-dmarc-diagram.png';
import phishingInfographic from '../assets/Phishing-Infographi_respose .png';
import smsSusImage from '../assets/sms-sus.jpg';
import susEmailImage from '../assets/sus_email.png';
import fishesVsImage from '../image_2026-11-24_131126701.png';
import BlastRevealSection from './howToFight/BlastRevealSection.jsx';
import DrowningBubbles from './howToFight/DrowningBubbles.jsx';
import ExpandableMediaBlast from './howToFight/ExpandableMediaBlast.jsx';
import FishFighter from './howToFight/FishFighter.jsx';
import WaterBackground from './howToFight/WaterBackground.jsx';
import {
  employeeProtections,
  orgProtections,
  trainingProtections,
} from './howToFight/howToFightContent.js';
import useFishBattle from './howToFight/useFishBattle.js';
import './howToFight/howToFight.css';

const FIGHT_MEDIA = {
  dnsDmarc: {
    id: 'dns-dmarc',
    src: dnsDmarcDiagram,
    alt: 'Diagram showing DNS zone DMARC, DKIM, and SPF email authentication flow',
    caption: 'DNS, DMARC, DKIM & SPF verification',
    title: 'DNS, DMARC, DKIM & SPF Email Verification',
    description:
      'Inbound mail servers check SPF and DKIM against the sender domain’s DNS DMARC policy to quarantine or reject spoofed phishing emails.',
    theme: 'crimson',
  },
  susEmail: {
    id: 'sus-email',
    src: susEmailImage,
    alt: 'Example of a suspicious PayPal phishing email creating false urgency',
    caption: 'Suspicious phishing email',
    title: 'Spotting a Suspicious Phishing Email',
    description:
      'Watch for red flags like mismatched sender domains (mailbox.com), fake 24-hour urgency, generic greetings, and urgent links asking to confirm account details.',
    theme: 'blue',
  },
  smsSus: {
    id: 'sms-sus',
    src: smsSusImage,
    alt: 'Example of a suspicious delivery smishing text message',
    caption: 'Suspicious smishing text',
    title: 'Spotting a Smishing Text Message',
    description:
      'Unexpected delivery texts from unknown numbers with awkward grammar and lookalike URLs (rescheduledelivery-canpost.com) are classic smishing traps.',
    theme: 'blue',
  },
  infographic: {
    id: 'phishing-infographic',
    src: phishingInfographic,
    alt: 'Phishing awareness infographic highlighting warning signs and red flags',
    caption: 'Phishing awareness & red flags',
    title: 'Phishing Awareness & Red Flags',
    description:
      'Scammers exploit urgency, fear, and curiosity to steal passwords, money, and identity — always inspect sender addresses, links, and attachments.',
    theme: 'blue',
  },
};

function ClickableMedia({ item, onSelect, extraClass = '' }) {
  return (
    <figure className="fight-media-figure">
      <button
        type="button"
        className="fight-media-btn"
        onClick={() => onSelect(item)}
        aria-label={`Expand ${item.title}`}
      >
        <img
          src={item.src}
          alt={item.alt}
          className={`fight-media-img ${extraClass}`.trim()}
        />
        <span className="fight-media-hint">Click to expand</span>
      </button>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

export default function HowToFight() {
  const [openedMedia, setOpenedMedia] = useState([]);
  const [blastingMedia, setBlastingMedia] = useState(null);
  const expandedAnchorsRef = useRef({});
  const blastTimersRef = useRef([]);

  const isDnsDiagramOpened = openedMedia.some((entry) => entry.id === FIGHT_MEDIA.dnsDmarc.id);

  const {
    showBubblesIntro,
    hasSlightlyScrolled,
    scrollProgress,
    isBothFighting,
    isFish2Fleeing,
    fish1,
    fish2,
    showOrgFromBlast,
    showEmployeeFromBlast,
    orgSectionRef,
    employeeSectionRef,
  } = useFishBattle({ isDnsDiagramOpened });

  useEffect(() => () => {
    blastTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
  }, []);

  function registerMediaAnchor(id, node) {
    if (node) {
      expandedAnchorsRef.current[id] = node;
    } else {
      delete expandedAnchorsRef.current[id];
    }
  }

  function handleExpandMedia(item) {
    // If already opened on the page, keep it open and smoothly scroll to it
    if (openedMedia.some((entry) => entry.id === item.id)) {
      expandedAnchorsRef.current[item.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setBlastingMedia(item);

    const revealTimer = window.setTimeout(() => {
      setOpenedMedia((prev) => (prev.some((entry) => entry.id === item.id) ? prev : [...prev, item]));
      window.requestAnimationFrame(() => {
        expandedAnchorsRef.current[item.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }, 520);

    const endBlastTimer = window.setTimeout(() => {
      setBlastingMedia((current) => (current?.id === item.id ? null : current));
    }, 1050);

    blastTimersRef.current.push(revealTimer, endBlastTimer);
  }

  return (
    <div
      className={`fight-page ${showBubblesIntro ? 'is-submerging' : ''}`}
      style={{ '--depth': scrollProgress.toFixed(4) }}
    >
      <WaterBackground />
      <DrowningBubbles visible={showBubblesIntro} />

      <div
        className={`fish-battle-bg ${hasSlightlyScrolled ? 'is-active' : ''}`}
        aria-label="Interactive background phishing fishes"
      >
        <FishFighter
          variant="attacker"
          actorClassName="fish-one-actor"
          deathCenter={{ left: '50%', top: '48%' }}
          damageLabel="-20"
          isFighting={isBothFighting}
          fightClassName="is-fighting-left"
          ariaLabel={`Attack first phishing fish (${fish1.maxHp - fish1.hits} health left)`}
          {...fish1}
        />

        <FishFighter
          variant="defender"
          actorClassName="fish-two-actor"
          deathCenter={{ left: '50%', top: '52%' }}
          damageLabel="-25"
          isFighting={isBothFighting}
          fightClassName="is-fighting-right"
          isFleeing={isFish2Fleeing}
          ariaLabel={
            isFish2Fleeing
              ? 'Second fish swimming away! Click her to defeat her'
              : `Attack second phishing fish (${fish2.maxHp - fish2.hits} health left)`
          }
          {...fish2}
        />
      </div>

      <section
        className="fight-hero"
        style={{ backgroundImage: `url(${fishesVsImage})` }}
        aria-labelledby="page-title"
      >
        <div className="fight-hero-overlay">
          <h1 id="page-title">How to protect your organization and yourself from phishing</h1>
          <p>Scroll down to see how to fight back</p>
        </div>
      </section>

      <div className="fight-sections">
        <BlastRevealSection
          anchorRef={orgSectionRef}
          visible={showOrgFromBlast}
          theme="crimson"
        >
          <section className="content-panel fight-card blast-reveal-card">
            <div className="fight-split">
              <div>
                <h2>Protecting your organization</h2>
                <ul>
                  {orgProtections.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <ClickableMedia item={FIGHT_MEDIA.dnsDmarc} onSelect={handleExpandMedia} />
            </div>
          </section>
        </BlastRevealSection>

        <BlastRevealSection
          anchorRef={employeeSectionRef}
          visible={showEmployeeFromBlast}
          theme="blue"
        >
          <div className="blast-reveal-stack">
            <section className="content-panel fight-card blast-reveal-card">
              <div className="fight-split">
                <div>
                  <h2>Reducing employee risk</h2>
                  <ul>
                    {employeeProtections.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="fight-media-pair">
                  <ClickableMedia item={FIGHT_MEDIA.susEmail} onSelect={handleExpandMedia} />
                  <ClickableMedia item={FIGHT_MEDIA.smsSus} onSelect={handleExpandMedia} />
                </div>
              </div>
            </section>

            <section className="content-panel fight-card blast-reveal-card blast-reveal-delay">
              <div className="fight-split">
                <div>
                  <h2>Training and awareness</h2>
                  <ul>
                    {trainingProtections.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <ClickableMedia
                  item={FIGHT_MEDIA.infographic}
                  onSelect={handleExpandMedia}
                  extraClass="fight-media-infographic"
                />
              </div>
            </section>
          </div>
        </BlastRevealSection>

        <ExpandableMediaBlast
          items={openedMedia}
          blastingItem={blastingMedia}
          registerAnchor={registerMediaAnchor}
        />
      </div>
    </div>
  );
}
