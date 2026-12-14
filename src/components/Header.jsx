import { useState } from 'react';

export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a className="logo" href="#top">Portfolio<span>Gracza</span></a>

        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Główna nawigacja">
          <ul className="nav-list">
            <li><a href="#o-mnie" onClick={() => setMenuOpen(false)}>O mnie</a></li>
            <li><a href="#gry" onClick={() => setMenuOpen(false)}>Moje gry</a></li>
            <li><a href="#osiagniecia" onClick={() => setMenuOpen(false)}>Osiągnięcia</a></li>
            <li><a href="#quiz" onClick={() => setMenuOpen(false)}>Quiz</a></li>
            <li><a href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a></li>
          </ul>
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Zmień motyw na ciemny' : 'Zmień motyw na jasny'}
          >
            {theme === 'light' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
}