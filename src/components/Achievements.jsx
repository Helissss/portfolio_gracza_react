import { faqData } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section className="section" id="osiagniecia" aria-labelledby="achievements-title">
      <div className="container">
        <h2 id="achievements-title">Osiągnięcia i ciekawostki</h2>
        <p className="section-intro">Kliknij pytanie, aby rozwinąć odpowiedź.</p>

        <div className="faq">
          {faqData.map((item, index) => (
            <details key={index} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}