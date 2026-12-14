export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>&copy; 2026 Portfolio gracza. Projekt przepisany na React.</p>
        <ul className="footer-links">
          <li><a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://store.steampowered.com/" target="_blank" rel="noopener noreferrer">Steam</a></li>
          <li><a href="https://www.leagueoflegends.com/pl-pl/" target="_blank" rel="noopener noreferrer">League of Legends</a></li>
        </ul>
      </div>
    </footer>
  );
}