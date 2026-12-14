import { useState } from 'react';
import { gamesData } from '../data/portfolioData';

export default function GamesSection({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const categories = [
    { id: 'all', label: 'Wszystkie' },
    { id: 'soulslike', label: 'Soulslike' },
    { id: 'moba', label: 'MOBA' },
    { id: 'platformowka', label: 'Platformówki' },
    { id: 'fabularna', label: 'Fabularne' }
  ];

  // Filtrowanie po kategorii, wyszukiwanie po nazwie/opisie oraz sortowanie
  const filteredGames = gamesData
    .filter((game) => activeFilter === 'all' || game.category === activeFilter)
    .filter(
      (game) =>
        game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      if (sortBy === 'title-asc') return a.title.localeCompare(b.title, 'pl');
      return 0;
    });

  return (
    <section className="section section-alt" id="gry" aria-labelledby="games-title">
      <div className="container">
        <h2 id="games-title">Moje gry</h2>
        <p className="section-intro">
          Wybierz kategorię, wyszukaj tytuł lub kliknij zdjęcie, aby je powiększyć.
        </p>

        {/* NOWA FUNKCJONALNOŚĆ: Wyszukiwarka po nazwie/opisie oraz sortowanie */}
        <div className="filters" style={{ alignItems: 'center' }}>
          <input
            type="search"
            placeholder="Szukaj gry po nazwie lub opisie..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Szukaj gry"
            style={{
              padding: '0.4rem 0.8rem',
              minHeight: '44px',
              minWidth: '240px',
              borderRadius: '4px',
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              color: 'var(--text)',
              font: 'inherit'
            }}
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sortowanie gier"
            style={{
              padding: '0.4rem 0.8rem',
              minHeight: '44px',
              borderRadius: '4px',
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              color: 'var(--text)',
              font: 'inherit',
              cursor: 'pointer'
            }}
          >
            <option value="default">Sortuj: Domyślnie</option>
            <option value="rating-desc">Sortuj: Najwyższa ocena</option>
            <option value="title-asc">Sortuj: Alfabetycznie (A–Z)</option>
          </select>

          <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginLeft: 'auto' }}>
            Znaleziono: <strong>{filteredGames.length}</strong> z {gamesData.length}
          </span>
        </div>

        {/* Dotychczasowe filtry kategorii */}
        <div className="filters" role="group" aria-label="Filtrowanie gier">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-btn ${activeFilter === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Siatka kart gier */}
        {filteredGames.length > 0 ? (
          <div className="games-grid">
            {filteredGames.map((game) => (
              <article key={game.id} className="game-card">
                <img
                  src={game.img}
                  alt={game.alt}
                  loading="lazy"
                  onClick={() => onOpenLightbox({ src: game.img, alt: game.alt })}
                />
                <div className="game-card-body">
                  <h3>{game.title}</h3>
                  <p className="game-meta">{game.meta}</p>
                  <p>{game.description}</p>
                  <p className="game-rating">
                    Ocena: <strong>{game.rating}/10</strong>
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="no-results">Brak gier spełniających podane kryteria wyszukiwania.</p>
        )}
      </div>
    </section>
  );
}