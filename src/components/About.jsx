export default function About() {
  return (
    <section className="section" id="o-mnie" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title">O mnie</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Gram od wielu lat i najbardziej cenię gry, które wymagają cierpliwości,
              nauki schematów przeciwników i dopracowania własnego stylu walki.
              Nic nie smakuje tak jak pokonanie bossa po dziesiątej próbie.
            </p>
          </div>
          <ul className="stats" aria-label="Statystyki gracza">
            <li><strong>7</strong><span> gier w portfolio</span></li>
            <li><strong>3</strong><span> gry z serii FromSoftware</span></li>
            <li><strong>3191+</strong><span> godzin w LoL</span></li>
            <li><strong>12</strong><span> lat grania</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}