'use client';

import { FormEvent, useState } from 'react';
import { createWhatsAppLink } from '@/lib/contact';

export default function ContactForm() {
  const [showNotice, setShowNotice] = useState(false);
  const [whatsappFallback, setWhatsappFallback] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const projectTypes: Record<string, string> = {
      strategia: 'Consulenza strategica & UX/UI',
      web: 'Sito web o web app',
      gestito: 'Formula Sito Gestito',
      codice: 'Sito su misura, con codice e repository trasferiti',
      identita: 'Identità visiva & grafica',
      altro: 'Da definire insieme',
    };
    const projectType = projectTypes[String(formData.get('projectType'))] ?? 'Da definire insieme';
    const message = [
      `Ciao Teresa, mi chiamo ${String(formData.get('name')).trim()}.`,
      `Vorrei parlare di un possibile progetto: ${projectType}.`,
      `La mia email è ${String(formData.get('email')).trim()}.`,
      '',
      String(formData.get('message')).trim(),
    ].join('\n');

    const whatsappUrl = createWhatsAppLink(message);
    const whatsappWindow = window.open(whatsappUrl, '_blank');
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setWhatsappFallback('');
    } else {
      setWhatsappFallback(whatsappUrl);
    }
    setShowNotice(true);
  }

  return (
    <form className="contact-form" data-reveal onSubmit={handleSubmit}>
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
          <option value="codice">Sito su misura, in codice</option>
          <option value="identita">Identità visiva & grafica</option>
          <option value="altro">Non so ancora, ne parliamo</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Raccontami la tua idea</label>
        <textarea id="contact-message" name="message" required rows={5} />
      </div>
      <p className="form-note">
        Si aprirà WhatsApp con il messaggio già pronto. Controllalo e premi <strong>Invia</strong> per contattarmi.
      </p>
      <button className="button-link" type="submit">
        Continua su WhatsApp <span aria-hidden="true">↗</span>
      </button>
      {showNotice && (
        <>
          <p aria-live="polite" className="form-status" role="status">
            {whatsappFallback
              ? 'Il browser ha bloccato l’apertura automatica. Usa il link qui sotto; il messaggio sarà inviato solo quando premerai Invia in WhatsApp.'
              : 'WhatsApp si è aperto con il messaggio pronto. Sarà inviato solo quando premerai Invia nell’app.'}
          </p>
          {whatsappFallback && (
            <a
              className="button-link contact-form__whatsapp-fallback"
              href={whatsappFallback}
              rel="noopener noreferrer"
              target="_blank"
            >
              Apri WhatsApp <span aria-hidden="true">↗</span>
            </a>
          )}
        </>
      )}
    </form>
  );
}
