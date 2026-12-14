import { useState } from 'react';
import { quizData } from '../data/portfolioData';

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const score = quizData.reduce(
    (total, q) => (answers[q.id] === q.correct ? total + 1 : total),
    0
  );

  return (
    <section className="section section-alt" id="quiz" aria-labelledby="quiz-title">
      <div className="container">
        <h2 id="quiz-title">Quiz: jak dobrze znasz moje gry?</h2>
        <form className="quiz" onSubmit={handleSubmit} noValidate>
          {quizData.map((q) => {
            let statusClass = '';
            if (submitted) {
              statusClass = answers[q.id] === q.correct ? 'is-correct' : 'is-wrong';
            }

            return (
              <fieldset key={q.id} className={`quiz-question ${statusClass}`}>
                <legend>{q.question}</legend>
                {q.options.map((opt) => (
                  <label key={opt.value}>
                    <input
                      type="radio"
                      name={q.id}
                      value={opt.value}
                      checked={answers[q.id] === opt.value}
                      onChange={() => handleSelect(q.id, opt.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </fieldset>
            );
          })}

          <button className="btn btn-primary" type="submit">Sprawdź wynik</button>

          {submitted && (
            <p
              className="quiz-result"
              role="status"
              style={{ color: score === quizData.length ? 'var(--success)' : 'var(--text)' }}
            >
              Twój wynik: {score} z {quizData.length} punktów!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}