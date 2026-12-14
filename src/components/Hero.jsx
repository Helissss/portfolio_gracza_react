export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-kicker">Witaj w moim świecie gier</p>
          <h1 id="hero-title">Cześć, jestem graczem z pasją do trudnych wyzwań</h1>
          <p>
            Od wymagających soulslike'ów, przez rywalizację w League of Legends,
            po klasyki fabularne i rytmiczne platformówki. Sprawdź, w co gram i dlaczego.
          </p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#gry">Zobacz moje gry</a>
            <a className="btn btn-secondary" href="#kontakt">Napisz do mnie</a>
          </div>
        </div>
        <figure className="hero-figure">
          <img src="img/kot.jpeg" alt="Mój awatar gracza" width="400" height="400" />
          <figcaption>Mój awatar na platformie Steam</figcaption>
        </figure>
      </div>
    </section>
  );
}