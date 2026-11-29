import './home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-eyebrow">Welcome to Phishy Buisness</p>
            <h1 id="home-title">Don&apos;t take the bait.</h1>
            <p className="home-intro">
              Phishy Buisness helps you spot the tricks behind suspicious emails and learn how to stay safer online.
            </p>
            <div className="home-actions">
              <a className="home-button home-button-primary" href="#how-to-fight">Learn how to fight phishing <span aria-hidden="true">→</span></a>
              <a className="home-button home-button-secondary" href="#generate-email">Try the email builder</a>
            </div>
            <p className="home-note">Made for learning, not for casting real scams.</p>
          </div>

          <svg className="home-illustration" viewBox="0 0 520 420" aria-hidden="true">
            <circle cx="264" cy="210" r="185" fill="#d2ece0" />
            <circle cx="376" cy="100" r="33" fill="#f9d991" />
            <path d="M88 244 Q176 194 255 232 T451 220 V370 H88Z" fill="#6ac4b7" />
            <path d="M80 287 Q166 248 251 280 T448 270 V370 H80Z" fill="#299c9d" />
            <path d="M105 325 Q188 290 268 320 T433 307" fill="none" stroke="#a9e3d8" strokeWidth="5" strokeLinecap="round" />
            <path d="M80 370 Q123 307 196 330 Q229 340 248 370Z" fill="#efd29a" />
            <path d="M141 334 Q158 250 137 176" fill="none" stroke="#a8754f" strokeWidth="13" strokeLinecap="round" />
            <path d="M138 181 Q105 143 76 163 Q102 162 131 185 Q96 177 77 203 Q107 192 137 190 Q168 184 197 201 Q185 176 149 180 Q173 157 199 158 Q175 141 138 181Z" fill="#278572" />
            <path d="M138 181 Q125 145 100 143 Q124 159 133 183 Q141 147 165 135 Q162 159 145 183Z" fill="#1e6e60" />
            <g transform="rotate(-8 315 230)">
              <rect x="244" y="185" width="142" height="100" rx="10" fill="#fff9eb" stroke="#dfb979" strokeWidth="5" />
              <path d="M248 191 L315 239 L382 191 M248 280 L291 238 M382 280 L339 238" fill="none" stroke="#dfb979" strokeWidth="5" strokeLinejoin="round" />
              <circle cx="315" cy="239" r="8" fill="#e78970" />
            </g>
            <path d="M232 298 Q255 291 277 298 M370 307 Q391 300 413 307" fill="none" stroke="#d7f0e2" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      <section className="home-explore" aria-labelledby="explore-title">
        <div className="home-section-heading">
          <p className="home-eyebrow">Start exploring</p>
          <h2 id="explore-title">Learn to spot a phish</h2>
          <p>Understand the warning signs and practice recognizing them.</p>
        </div>
        <div className="home-cards">
          <a className="home-card" href="#about-phishing">
            <span className="home-card-number">01 / Learn</span>
            <h3>About phishing <span aria-hidden="true">↗</span></h3>
            <p>Learn what phishing is, how a hook is built, and the red flags worth stopping for.</p>
          </a>
          <a className="home-card" href="#how-to-fight">
            <span className="home-card-number">02 / Protect</span>
            <h3>Fight back against phishing <span aria-hidden="true">↗</span></h3>
            <p>Explore practical ways to protect yourself and your organization.</p>
          </a>
          <a className="home-card" href="#generate-email">
            <span className="home-card-number">03 / Practice</span>
            <h3>Build a training email <span aria-hidden="true">↗</span></h3>
            <p>See how common phishing tactics appear in a simulated message.</p>
          </a>
        </div>
        <p className="home-disclaimer">Use generated messages only in classroom simulations with participants&apos; permission.</p>
      </section>
    </div>
  );
}
