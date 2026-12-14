import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Proszę wpisać swoje imię.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Proszę wpisać adres e-mail.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Wprowadź poprawny adres e-mail (np. nazwa@domena.pl).';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Proszę wpisać treść wiadomości.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } else {
      setSuccess(false);
    }
  };

  return (
    <section className="section" id="kontakt" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">Kontakt</h2>
        <p className="section-intro">Chcesz razem zagrać albo pogadać o grach? Napisz do mnie!</p>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="name">Imię</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <span className="error-msg" role="alert">{errors.name}</span>
          </div>

          <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <span className="error-msg" role="alert">{errors.email}</span>
          </div>

          <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
            <label htmlFor="message">Wiadomość</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
            <span className="error-msg" role="alert">{errors.message}</span>
          </div>

          <button className="btn btn-primary" type="submit">Wyślij</button>
          {success && (
            <p className="form-success" role="status" aria-live="polite">
              Dziękuję za wiadomość! Odpiszę najszybciej, jak to możliwe.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}