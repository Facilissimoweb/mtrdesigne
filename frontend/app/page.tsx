import type { Metadata } from 'next';
import Link from 'next/link';
import ProjectGrid from '@/components/marketing/ProjectGrid';

export const metadata: Metadata = {
  title: 'Web design, siti e identità visiva',
};

const pillars = [
  {
    number: '01',
    title: 'Prima le persone',
    text: <>Ascolto ciò che ti serve e progetto esperienze <strong>accessibili, intuitive e vicine alle persone</strong>.</>,
  },
  {
    number: '02',
    title: 'Bellezza con un perché',
    text: <>Ogni scelta visiva ha un obiettivo: <strong>raccontare il tuo valore</strong> e rendere il messaggio riconoscibile.</>,
  },
  {
    number: '03',
    title: 'Soluzioni che durano',
    text: <>Un progetto <strong>curato, veloce e facile da gestire</strong>, costruito per crescere insieme alla tua attività.</>,
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero__grid">
          <div className="hero__content">
            <span className="eyebrow">Macerata · Online ovunque</span>
            <h1 className="display-title">
              Il digitale, <em>più umano.</em>
            </h1>
            <p className="hero__copy">
              Sono Teresa, web e graphic designer. Aiuto professioniste e piccole realtà a trasformare idee
              in <strong>esperienze digitali chiare, belle da vivere e semplici da usare</strong>.
            </p>
            <div className="hero__actions">
              <Link className="button-link" href="/contatti">
                Raccontami il tuo progetto <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/progetti">
                Guarda i progetti <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <div className="hero-art" aria-label="Composizione astratta in verde e terracotta" role="img">
            <span className="hero-art__sun" />
            <span className="hero-art__shape" />
            <span className="hero-art__note">Design con intenzione</span>
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Il mio modo di lavorare</span>
              <h2 className="section-title">Un buon progetto parte <em>dalle domande giuste.</em></h2>
            </div>
            <p className="section-heading__aside">
              <strong>Strategia, design e tecnologia lavorano insieme.</strong> Il risultato deve avere senso per la tua attività e per le persone che vuoi raggiungere.
            </p>
          </div>
          <div className="pillars">
            {pillars.map((pillar) => (
              <article className="pillar" key={pillar.number}>
                <span className="pillar__number">{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Una selezione di concept</span>
              <h2 className="section-title">Idee che prendono <em>forma.</em></h2>
            </div>
            <Link className="text-link" href="/progetti">
              Tutti i progetti <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ProjectGrid limit={3} showFilters={false} />
        </div>
      </section>

      <section className="shell section">
        <div className="cta-panel">
          <div className="cta-panel__content">
            <span className="eyebrow">Hai un’idea in mente?</span>
            <h2>Facciamole spazio, insieme.</h2>
            <p>
              Partiamo da una chiacchierata senza impegno: <strong>mettiamo a fuoco le tue esigenze</strong> e capiamo quale strada può funzionare.
            </p>
            <Link className="button-link button-link--light" href="/contatti">
              Richiedi una consulenza <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
