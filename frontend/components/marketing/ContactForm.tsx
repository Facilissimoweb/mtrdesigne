'use client';

import { FormEvent, useState } from 'react';

export default function ContactForm() {
  const [showNotice, setShowNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowNotice(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Nome</label>
        <input autoComplete="name" id="contact-name" name="name" required />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email</label>
        <input autoComplete="email" id="contact-email" name="email" required type="email" />
      </div>
      <div className="form-field">
        <label htmlFor="project-type">Tipologia di progetto</label>
        <select defaultValue="" id="project-type" name="projectType" required>
          <option disabled value="">Seleziona un’opzione</option>
          <option value="strategia">Consulenza strategica & UX/UI</option>
          <option value="web">Sito web o web app</option>
          <option value="gestito">Formula Sito Gestito</option>
          <option value="identita">Identità visiva & grafica</option>
          <option value="altro">Non so ancora, ne parliamo</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Raccontami la tua idea</label>
        <textarea id="contact-message" name="message" required rows={5} />
      </div>
      <p className="form-note">
        Il modulo è pronto per essere collegato a EmailJS o Supabase. <strong>Al momento non invia né archivia i dati.</strong>
      </p>
      <button className="button-link" type="submit">
        Verifica il messaggio <span aria-hidden="true">↗</span>
      </button>
      {showNotice && (
        <p aria-live="polite" className="form-status" role="status">
          I campi sono compilati correttamente, ma il modulo non è ancora collegato a un servizio di invio. <strong>Nessun dato è stato trasmesso.</strong>
        </p>
      )}
    </form>
  );
}
