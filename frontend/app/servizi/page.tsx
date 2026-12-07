import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Servizi & Formule',
  description:
    'Consulenza UX/UI, siti web e web app su misura, formula Sito Gestito e identità visiva per professionisti e piccole attività.',
  path: '/servizi',
});

const services = [
  {
    number: '01',
    title: 'Consulenza strategica & UX/UI',
    description: <>Mettiamo ordine nelle idee, definiamo le priorità e progettiamo percorsi digitali che siano <strong>intuitivi per le persone</strong> e utili per la tua attività.</>,
    tag: 'Direzione e progettazione',
  },
  {
    number: '02',
    title: 'Siti web & web app su misura',
    description: <>Realizzo siti e applicazioni web <strong>responsive, veloci e accessibili</strong>. Ogni dettaglio, dai contenuti alla navigazione, lavora per raccontarti meglio.</>,
    tag: 'Progetto personalizzato',
  },
  {
    number: '03',
    title: 'Formula “Sito Gestito”',
    description: <>Una formula in abbonamento (WaaS) per avere il tuo sito online <strong>senza preoccuparti degli aspetti tecnici ricorrenti</strong>. La soluzione e le attività incluse si definiscono insieme.</>,
    tag: 'WaaS · Senza pensieri tecnici',
  },
  {
    number: '04',
    title: 'Identità visiva & grafica',
    description: <>Costruiamo un <strong>linguaggio visivo coerente e riconoscibile</strong>: identità, materiali digitali e strumenti per comunicare con continuità.</>,
    tag: 'Identità e comunicazione',
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Servizi & Formule</span>
        <h1 className="display-title">Le idee migliori meritano <em>la forma giusta.</em></h1>
        <p className="page-intro__copy">
          Dalla prima intuizione alla presenza online completa, <strong>scegliamo insieme ciò che serve davvero</strong> al tuo progetto.
        </p>
      </section>

      <section className="shell service-list" aria-label="Servizi disponibili">
        {services.map((service) => (
          <article className="service-card" data-reveal key={service.number}>
            <span className="service-card__number">{service.number}</span>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <span className="service-card__tag">{service.tag}</span>
          </article>
        ))}
      </section>

      <section className="shell service-note" data-reveal>
        <div className="service-note__content">
          <h2>Una formula davvero su misura.</h2>
          <p>
            Ogni attività ha tempi e necessità diversi. Per questo definisco insieme a te <strong>obiettivi, contenuti e modalità di collaborazione</strong>, con un percorso chiaro fin dall’inizio.
          </p>
        </div>
        <Image
          alt="Scrivania luminosa con laptop, monitor e piante"
          className="service-note__image"
          height={900}
          sizes="(min-width: 700px) 45vw, 100vw"
          src="/images/creative-workspace.webp"
          width={1200}
        />
      </section>

      <section className="shell section">
        <div className="cta-panel" data-reveal>
          <div className="cta-panel__content">
            <span className="eyebrow">Da dove cominciamo?</span>
            <h2>Raccontami cosa vuoi realizzare.</h2>
            <Link className="button-link button-link--light" href="/contatti">
              Parliamone <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
