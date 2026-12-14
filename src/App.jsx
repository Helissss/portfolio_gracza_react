import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import GamesSection from './components/GamesSection';
import Achievements from './components/Achievements';
import Quiz from './components/Quiz';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || '');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Zapis i aplikowanie motywu
  useEffect(() => {
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.removeItem('theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? '' : 'light'));
  };

  // Zamykanie Lightboxa klawiszem Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Przycisk powrotu na górę po przewinięciu strony
  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Przejdź do treści</a>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero />
        <About />
        <GamesSection onOpenLightbox={(img) => setLightboxImg(img)} />
        <Achievements />
        <Quiz />
      </main>

      <Footer />

      {showTopBtn && (
        <button
          className="back-to-top"
          type="button"
          aria-label="Wróć na górę strony"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}

      {lightboxImg && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Powiększone zdjęcie"
          onClick={() => setLightboxImg(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Zamknij podgląd"
            onClick={() => setLightboxImg(null)}
          >
            ✕
          </button>
          <img
            src={lightboxImg.src}
            alt={lightboxImg.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}