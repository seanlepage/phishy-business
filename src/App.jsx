import { useEffect, useRef, useState } from 'react';
import AboutPhishing from './pages/AboutPhishing/AboutPhishing.jsx';
import EmailGenerator from './pages/GenerateEmail/EmailGenerator.jsx';
import HowToFight from './pages/HowToFight/HowToFight.jsx';
import FishingIntro from './components/FishingIntro.jsx';
import Home from './pages/Home/Home.jsx';

const mainClasses = {
  home: 'home-main',
  'about-phishing': 'about-main',
  'how-to-fight': 'fight-main',
};

const pages = [
  { id: 'home', title: 'Home' },
  { id: 'generate-email', title: 'Generate Email' },
  { id: 'about-phishing', title: 'About Phishing' },
  { id: 'how-to-fight', title: 'How to Fight' },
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

function PageContent({ page }) {
  if (page.id === 'home') {
    return <Home />;
  }

  if (page.id === 'generate-email') {
    return <EmailGenerator />;
  }

  if (page.id === 'how-to-fight') {
    return <HowToFight />;
  }

  if (page.id === 'about-phishing') {
    return <AboutPhishing />;
  }

  return (
    <section className="content-panel" aria-labelledby="page-title">
      <h1 id="page-title">{page.title}</h1>
      <p>This section is coming soon.</p>
    </section>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);
  const [emailArrival] = useState(
    () => new URLSearchParams(window.location.search).get('from') === 'email',
  );
  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [showIntro, setShowIntro] = useState(
    () => emailArrival || !reducedMotion,
  );
  const introPlayed = useRef(showIntro);

  useEffect(() => {
    if (!showIntro && introPlayed.current) {
      document.getElementById('main-content')?.focus();
      introPlayed.current = false;
    }
  }, [showIntro]);

  useEffect(() => {
    function handleNavigation() {
      setCurrentPage(getCurrentPage());
      document.getElementById('main-content')?.focus();
    }

    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  useEffect(() => {
    document.title = `${currentPage.title} | Phishy Buisness`;
  }, [currentPage]);

  return (
    <>
      {showIntro && (
        <FishingIntro
          emailArrival={emailArrival}
          reducedMotion={reducedMotion}
          onFinish={() => setShowIntro(false)}
        />
      )}
      <div inert={showIntro ? true : undefined}>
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
          className={mainClasses[currentPage.id]}
          tabIndex={-1}
        >
          <PageContent key={currentPage.id} page={currentPage} />
        </main>
      </div>
    </>
  );
}
