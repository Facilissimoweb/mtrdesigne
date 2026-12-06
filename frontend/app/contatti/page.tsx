import type { Metadata } from 'next';
import Image from 'next/image';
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
          <Image
            alt="Pennino su un foglio durante la pianificazione di un progetto"
            className="contact-details__image"
            height={700}
            sizes="(min-width: 900px) 30vw, 100vw"
            src="/images/project-planning.webp"
            width={1000}
          />
          <div className="contact-details__content">
            <h2>Una prima chiacchierata, senza impegno.</h2>
            <p>
              Conosciamoci e <strong>mettiamo a fuoco quello che ti serve</strong>. Ti aiuterò a individuare i prossimi passi, con chiarezza e senza fretta.
            </p>
            <p className="contact-details__place">
              <strong>Macerata, Marche</strong><br />
              Incontro online disponibile ovunque.
            </p>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
