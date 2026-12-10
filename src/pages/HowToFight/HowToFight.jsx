import fishesVsImage from '../../../image_2026-11-24_131126701.png';
import BlastRevealSection from './howToFight/BlastRevealSection.jsx';
import DrowningBubbles from './howToFight/DrowningBubbles.jsx';
import FishFighter from './howToFight/FishFighter.jsx';
import {
  employeeProtections,
  orgProtections,
  verificationExamples,
} from './howToFight/howToFightContent.js';
import useFishBattle from './howToFight/useFishBattle.js';
import './howToFight/howToFight.css';

function PlaceholderImage({ label }) {
  return (
    <div className="placeholder-image" role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

export default function HowToFight() {
  const {
    showBubblesIntro,
    hasSlightlyScrolled,
    isBothFighting,
    isFish2Fleeing,
    fish1,
    fish2,
    showOrgFromBlast,
    showEmployeeFromBlast,
    orgSectionRef,
    employeeSectionRef,
  } = useFishBattle();

  return (
    <div className={`fight-page ${showBubblesIntro ? 'is-submerging' : ''}`}>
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
          <h1 id="page-title">How to protect your organization from phishing</h1>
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
        </BlastRevealSection>
      </div>
    </div>
  );
}
