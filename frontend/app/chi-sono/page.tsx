import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Chi sono & Metodo',
  description:
    'Il percorso e il metodo di M. Teresa Rogani: ascolto, progettazione e verifica per creare siti accessibili, curati e facili da gestire.',
  path: '/chi-sono',
});

export default function AboutPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Chi sono & Metodo</span>
        <h1 className="display-title">Progetto il digitale con <em>sguardo umano.</em></h1>
        <p className="page-intro__copy">
          Credo in una tecnologia che <strong>avvicina, semplifica e lascia spazio alle persone</strong>. Per questo unisco sensibilità visiva e pensiero progettuale.
        </p>
      </section>

      <section className="shell about-layout">
        <div className="about-art" data-reveal>
          <Image
            alt="Pennelli e colori su una tavolozza, strumenti per il lavoro di identità visiva"
            className="about-art__image"
            fill
            sizes="(min-width: 700px) 40vw, 100vw"
            src="/images/visual-design-studio.webp"
          />
        </div>
        <div className="about-copy" data-reveal>
          <h2>Piacere, sono Teresa.</h2>
          <p>
            Mi occupo di comunicazione visiva e progetti digitali, accompagnando ogni realtà a trovare il proprio modo di stare online. <strong>Mi interessa capire cosa rende speciale un progetto</strong>, prima ancora di decidere come farlo apparire.
          </p>
          <p>
            Il mio percorso parte dalla Grafica Pubblicitaria e prosegue con la Laurea in Tecniche della Comunicazione Visiva all’Accademia di Belle Arti di Macerata. <strong>Formazione e curiosità mi aiutano a tenere insieme contenuto, forma e tecnologia.</strong>
          </p>
          <div className="education-card">
            <strong>Formazione visiva, sguardo aperto</strong>
            <span>Grafica Pubblicitaria · Laurea in Tecniche della Comunicazione Visiva, Accademia di Belle Arti di Macerata</span>
          </div>
        </div>
      </section>

      <section className="method-band">
        <div className="shell method-layout">
          <div className="method-copy" data-reveal>
            <span className="eyebrow">Umanesimo digitale</span>
            <h2>La tecnologia ha valore quando migliora la vita di chi la usa.</h2>
            <p>
              Per me significa progettare <strong>strumenti accessibili, rispettosi del tempo e delle esigenze delle persone</strong>. Un sito non deve solo essere bello: deve farsi capire, funzionare bene su mobile e aiutare a raggiungere un obiettivo.
            </p>
            <Link className="text-link" href="/servizi">
              Scopri come posso aiutarti <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="method-steps">
            <article className="method-step" data-reveal>
              <span>01</span>
              <div><h3>Ascolto e direzione</h3><p>Definiamo insieme <strong>obiettivi, persone e priorità</strong> prima di passare alle soluzioni.</p></div>
            </article>
            <article className="method-step" data-reveal>
              <span>02</span>
              <div><h3>Progetto e costruisco</h3><p>Do forma a un’esperienza <strong>chiara, curata e coerente</strong> con la tua identità.</p></div>
            </article>
            <article className="method-step" data-reveal>
              <span>03</span>
              <div><h3>Verifico e accompagno</h3><p>Controllo il progetto su schermi diversi e ti aiuto a <strong>gestirlo con serenità</strong>.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="shell section">
        <div className="cta-panel" data-reveal>
          <div className="cta-panel__content">
            <span className="eyebrow">Ogni progetto inizia da una conversazione</span>
            <h2>Parliamo della tua idea.</h2>
            <Link className="button-link button-link--light" href="/contatti">
              Contattami <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
