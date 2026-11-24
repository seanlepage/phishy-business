import { useEffect, useState } from 'react';
import fishesVsImage from '../image_2026-11-24_131126701.png';

const pages = [
  { id: 'generate-email', title: 'Generate Email' },
  { id: 'about-phishing', title: 'About Phishing' },
  { id: 'how-to-fight', title: 'How to Fight' },
];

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

function getCurrentPage() {
  return pages.find((page) => `#${page.id}` === window.location.hash) ?? pages[0];
}

function TopBar({ currentPage }) {
  return (
    <header className="top-bar">
      <nav aria-label="Main navigation">
        {pages.map((page) => (
          <a
            key={page.id}
            href={`#${page.id}`}
            aria-current={page.id === currentPage.id ? 'page' : undefined}
          >
            {page.title}
          </a>
        ))}
      </nav>
    </header>
  );
}

function PlaceholderImage({ label }) {
  return (
    <div className="placeholder-image" role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

function HowToFightPage() {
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

  return (
    <div className="fight-page">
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

function PageContent({ page }) {
  if (page.id === 'how-to-fight') {
    return <HowToFightPage />;
  }

  // HEre will be pages content
  return (
    <section className="content-panel" aria-labelledby="page-title">
      <h1 id="page-title" className="visually-hidden">{page.title}</h1>
    </section>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);

  useEffect(() => {
    function handleNavigation() {
      setCurrentPage(getCurrentPage());
      document.getElementById('main-content')?.focus();
    }

    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  useEffect(() => {
    document.title = `${currentPage.title} | Phishy`;
  }, [currentPage]);

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        Skip to content
      </a>
      <TopBar currentPage={currentPage} />
      <main
        id="main-content"
        className={currentPage.id === 'how-to-fight' ? 'fight-main' : undefined}
        tabIndex={-1}
      >
        <PageContent key={currentPage.id} page={currentPage} />
      </main>
    </>
  );
}
