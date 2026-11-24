import { useEffect, useState } from 'react';
import EmailGenerator from './EmailGenerator.jsx';
import HowToFight from './HowToFight.jsx';

const pages = [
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
  if (page.id === 'generate-email') {
    return <EmailGenerator />;
  }

  if (page.id === 'how-to-fight') {
    return <HowToFight />;
  }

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
