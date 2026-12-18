import Image from 'next/image';
import ContactForm from '@/components/marketing/ContactForm';
import PageHero from '@/components/marketing/PageHero';
import { createWhatsAppLink, PHONE_LINK } from '@/lib/contact';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Parliamone / Contatti',
  description:
    'Raccontami il tuo progetto: una prima chiacchierata senza impegno, via form o WhatsApp. Base a Macerata, lavoro online in tutta Italia.',
  path: '/contatti',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        copy={<>Hai un’idea, una domanda o vuoi capire da dove partire? <strong>Raccontamela: ogni buon progetto comincia con un confronto.</strong></>}
        eyebrow="Parliamone / Contatti"
        image={{ src: '/images/pages/contatti-hero.webp', priority: true }}
        fullBleed
        title={<>Il prossimo progetto potrebbe <em>iniziare qui.</em></>}
      />
      <section className="shell contact-layout">
        <aside className="contact-details" data-reveal>
          <Image
            alt="Tablet con un'interfaccia di messaggistica e contatto"
            className="contact-details__image"
            height={880}
            sizes="(min-width: 900px) 30vw, 100vw"
            src="/images/pages/contatti-note.webp"
            width={1184}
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
            <p className="contact-details__phone">
              <strong>Telefono e WhatsApp</strong><br />
              <a href={`tel:${PHONE_LINK}`}>379 360 3321</a>
            </p>
            <a
              className="contact-details__whatsapp"
              href={createWhatsAppLink('Ciao Teresa, arrivo dal sito e vorrei parlare di un possibile progetto.')}
              rel="noopener noreferrer"
              target="_blank"
            >
              Scrivimi su WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
