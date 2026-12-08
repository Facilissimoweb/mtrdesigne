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

      <section className="section section--border">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">Competenze & strumenti</span>
              <h2 className="section-title">Tecnologia con <em>cura artigiana.</em></h2>
            </div>
            <p className="section-heading__aside">
              Scelgo gli strumenti in base al progetto, non il contrario. <strong>Qui c’è ciò che uso davvero</strong>, dal design al codice fino alla messa online.
            </p>
          </div>

          <div className="skills-grid">
            <article className="skill-card" data-reveal>
              <span aria-hidden="true" className="skill-card__number">01</span>
              <h3>Design & esperienza</h3>
              <ul className="skill-tags">
                <li>UX/UI design</li>
                <li>Architettura dell’informazione</li>
                <li>Wireframe e prototipi</li>
                <li>Design system</li>
                <li>Tipografia</li>
                <li>Accessibilità WCAG</li>
              </ul>
              <p className="skill-note">Progetto prima su carta e su schermo, verificando contrasti, gerarchie e percorsi prima di scrivere codice.</p>
            </article>

            <article className="skill-card" data-reveal>
              <span aria-hidden="true" className="skill-card__number">02</span>
              <h3>Front-end</h3>
              <ul className="skill-tags">
                <li>HTML5</li>
                <li>CSS3</li>
                <li>JavaScript</li>
                <li>TypeScript</li>
                <li>React</li>
                <li>Next.js (App Router)</li>
                <li>Tailwind CSS</li>
                <li>Micro-interazioni</li>
              </ul>
              <p className="skill-note">Interfacce responsive costruite a componenti, con attenzione a performance, semantica e leggibilità.</p>
            </article>

            <article className="skill-card" data-reveal>
              <span aria-hidden="true" className="skill-card__number">03</span>
              <h3>CMS & WordPress</h3>
              <ul className="skill-tags">
                <li>WordPress</li>
                <li>Temi e child theme</li>
                <li>Plugin</li>
                <li>Contenuti e ruoli</li>
                <li>Blog e SEO</li>
                <li>Aggiornamenti e manutenzione</li>
              </ul>
              <p className="skill-note">Quando serve autonomia nella gestione dei contenuti, WordPress è la scelta più diretta: lo configuro, lo aggiorno e lo rendo semplice da usare.</p>
            </article>

            <article className="skill-card" data-reveal>
              <span aria-hidden="true" className="skill-card__number">04</span>
              <h3>Back-end & integrazioni</h3>
              <ul className="skill-tags">
                <li>API REST</li>
                <li>Node.js · Next.js API</li>
                <li>Python · FastAPI</li>
                <li>Supabase · PostgreSQL</li>
                <li>Autenticazione</li>
                <li>Integrazioni AI</li>
              </ul>
              <p className="skill-note">Form, aree riservate e servizi esterni collegati tramite API, scegliendo ogni volta la soluzione più leggera.</p>
            </article>

            <article className="skill-card" data-reveal>
              <span aria-hidden="true" className="skill-card__number">05</span>
              <h3>SEO & contenuti per l’AI</h3>
              <ul className="skill-tags">
                <li>SEO tecnica</li>
                <li>Dati strutturati JSON-LD</li>
                <li>Sitemap e robots</li>
                <li>llms.txt</li>
                <li>Testi e microcopy</li>
                <li>Open Graph</li>
              </ul>
              <p className="skill-note">Strutturo contenuti e metadati perché il sito si faccia trovare dai motori di ricerca e capire dagli assistenti AI.</p>
            </article>

            <article className="skill-card" data-reveal>
              <span aria-hidden="true" className="skill-card__number">06</span>
              <h3>Deploy & cura</h3>
              <ul className="skill-tags">
                <li>Git e GitHub</li>
                <li>Vercel</li>
                <li>Hosting e domini</li>
                <li>Backup</li>
                <li>Monitoraggio</li>
                <li>Manutenzione</li>
              </ul>
              <p className="skill-note">Ogni progetto è versionato e messo online con un flusso tracciabile, così resta in ordine anche dopo la consegna.</p>
            </article>
          </div>

          <div className="delivery-panel" data-reveal>
            <div className="delivery-panel__intro">
              <span className="eyebrow">Due modi di avere il tuo sito</span>
              <h3>Sito Gestito o progetto tuo, in codice.</h3>
              <p>
                Lo stesso progetto curato, con due formule di consegna: <strong>continui ad appoggiarti a me</strong> per la parte tecnica, oppure <strong>entri in possesso del progetto</strong> e lo porti con te.
              </p>
            </div>

            <div className="delivery-options">
              <article className="delivery-option">
                <span className="delivery-option__label">Sito Gestito · WaaS</span>
                <h4>La parte tecnica resta a me.</h4>
                <ul>
                  <li>Hosting, dominio, aggiornamenti e backup seguiti direttamente.</li>
                  <li>Modifiche periodiche dentro un monte ore concordato.</li>
                  <li>Monitoraggio e un referente unico per ogni richiesta.</li>
                </ul>
              </article>

              <article className="delivery-option">
                <span className="delivery-option__label">Sito su misura · codice tuo</span>
                <h4>Il progetto è tuo, da subito.</h4>
                <ul>
                  <li>Repository GitHub con codice e cronologia, trasferito sul tuo account.</li>
                  <li>Deploy sul tuo account Vercel o su un hosting scelto da te.</li>
                  <li>Nessun vincolo di piattaforma: il progetto resta tuo anche se un domani cambiamo strada.</li>
                </ul>
              </article>
            </div>

            <div className="delivery-panel__footer">
              <p>In entrambi i casi il sito nasce su misura: cambia solo chi se ne prende cura dopo la consegna.</p>
              <Link className="text-link" href="/servizi">
                Confronta le formule <span aria-hidden="true">↗</span>
              </Link>
            </div>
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
