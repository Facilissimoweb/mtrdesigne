import type { Metadata } from 'next';
import ContactForm from '@/components/marketing/ContactForm';

export const metadata: Metadata = {
  title: 'Contatti',
};

export default function ContactPage() {
  return (
    <>
      <section className="shell page-intro">
        <span className="eyebrow">Contatti</span>
        <h1 className="display-title">Il prossimo progetto potrebbe <em>iniziare qui.</em></h1>
        <p className="page-intro__copy">
          Hai un’idea, una domanda o vuoi capire da dove partire? <strong>Raccontamela: ogni buon progetto comincia con un confronto.</strong>
        </p>
      </section>
      <section className="shell contact-layout">
        <aside className="contact-details">
          <h2>Una prima chiacchierata, senza impegno.</h2>
          <p>
            Conosciamoci e <strong>mettiamo a fuoco quello che ti serve</strong>. Ti aiuterò a individuare i prossimi passi, con chiarezza e senza fretta.
          </p>
          <p className="contact-details__place">
            <strong>Macerata, Marche</strong><br />
            Incontro online disponibile ovunque.
          </p>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
