import Link from 'next/link';
import PageHero from '@/components/marketing/PageHero';
import PhotoSlot from '@/components/marketing/PhotoSlot';
import { pageMetadata } from '@/lib/seo';
import { sitePhotos } from '@/lib/site-photos';

export const metadata = pageMetadata({
  title: 'Sito su misura in codice',
  description:
    'Come funziona la consegna di un sito in codice: repository GitHub, deploy Vercel, documentazione e passaggio del progetto al cliente.',
  path: '/sito-in-codice',
});

const deliverables = [
  {
    title: 'Repository completo',
    text: 'Il codice sorgente su GitHub con la cronologia dei commit, così ogni modifica resta tracciabile.',
  },
  {
    title: 'Deploy tuo',
    text: 'Il sito online sul tuo account Vercel o sull’hosting che scegli, con dominio e certificati configurati.',
  },
  {
    title: 'Account e servizi',
    text: 'GitHub, Vercel, dominio e servizi esterni intestati a te: nessun passaggio obbligato da me.',
  },
  {
    title: 'Documentazione',
    text: 'Istruzioni per avviare, aggiornare e mettere online il progetto senza dover indovinare.',
  },
  {
    title: 'Licenze chiare',
    text: 'Il codice del progetto è tuo; le librerie open source mantengono le rispettive licenze.',
  },
  {
    title: 'Formazione breve',
    text: 'Una sessione di passaggio su come aggiornare i contenuti e gestire il deploy.',
  },
];

const steps = [
  {
    title: 'Definizione',
    text: 'Mettiamo a fuoco obiettivi, pagine, funzioni e tempi: decidiamo cosa serve davvero prima di costruire.',
  },
  {
    title: 'Sviluppo',
    text: 'Costruisco il progetto su un repository versionato, così l’avanzamento è sempre visibile e ricostruibile.',
  },
  {
    title: 'Collaudo',
    text: 'Verifico responsive, accessibilità, prestazioni e contenuti prima di considerare il sito pronto.',
  },
  {
    title: 'Passaggio',
    text: 'Trasferisco repository e deploy, imposto gli accessi e ti mostro come gestire il progetto.',
  },
];

const comparison = [
  {
    title: 'Proprietà del progetto',
    managed: 'Contenuti e sito sono tuoi; codice e infrastruttura li gestisco io.',
    code: 'Repository, codice e cronologia sono tuoi.',
  },
  {
    title: 'Dove vive il sito',
    managed: 'Hosting e dominio scelti e seguiti da me.',
    code: 'Il tuo account Vercel o l’hosting che preferisci.',
  },
  {
    title: 'Chi aggiorna',
    managed: 'Io, dentro il monte ore concordato.',
    code: 'Tu o chi preferisci; posso formare voi o restare disponibile a ore.',
  },
  {
    title: 'Aggiornamenti e backup',
    managed: 'Seguiti da me nella formula.',
    code: 'Restano a chi gestisce l’infrastruttura.',
  },
  {
    title: 'Costi tecnici',
    managed: 'Definiti nella formula concordata.',
    code: 'Li gestisci tu, direttamente sui tuoi account.',
  },
  {
    title: 'Se cambiamo strada',
    managed: 'Il sito resta online e si può passare alla consegna in codice.',
    code: 'Nessun vincolo: il progetto può essere spostato o affidato ad altri.',
  },
];

export default function CodeDeliveryPage() {
  return (
    <>
      <PageHero
        copy={<>Progetto, costruisco e poi <strong>ti consegno tutto</strong>: repository, codice e deploy passano sul tuo account. Da quel momento il sito non dipende più da me per restare online.</>}
        eyebrow="Consegna in codice"
        image={{ src: '/images/pages/sito-codice-hero.webp', priority: true }}
        title={<>Il sito è tuo, <em>davvero.</em></>}
      />

      <section className="section section--border">
        <div className="shell">
          <div className="with-photo with-photo--right">
            <PhotoSlot alt={sitePhotos.sitoCodice.alt} shape="arch" src={sitePhotos.sitoCodice.src} />
            <div>
              <div className="section-heading" data-reveal>
                <div>
                  <span className="eyebrow">Cosa ricevi</span>
                  <h2 className="section-title">Tutto quello che serve <em>per continuare da solo.</em></h2>
                </div>
                <p className="section-heading__aside">
                  Non è un archivio da mettere da parte: è un progetto che puoi avviare, modificare e spostare senza chiedermi il permesso.
                </p>
              </div>
              <div className="code-grid">
                {deliverables.map((item) => (
                  <article className="code-card" data-reveal key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">Come funziona</span>
              <h2 className="section-title">Dal progetto <em>al passaggio di consegne.</em></h2>
            </div>
            <p className="section-heading__aside">
              Le tappe del metodo, più il passaggio di consegne: il progetto arriva nelle tue mani con accessi e istruzioni.
            </p>
          </div>
          <div className="method-steps code-steps">
            {steps.map((step, index) => (
              <article className="method-step" data-reveal key={step.title}>
                <span aria-hidden="true">{`0${index + 1}`}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--border section--muted">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">Sito Gestito o codice</span>
              <h2 className="section-title">La differenza, <em>punto per punto.</em></h2>
            </div>
            <p className="section-heading__aside">
              Le due formule partono dallo stesso progetto su misura. Cambia cosa resta a me dopo la consegna.
            </p>
          </div>
          <div className="compare-list" data-reveal>
            <div className="compare-head">
              <span>Criterio</span>
              <span>Sito Gestito</span>
              <span>In codice</span>
            </div>
            {comparison.map((row) => (
              <div className="compare-row" key={row.title}>
                <h3>{row.title}</h3>
                <p>
                  <span>Sito Gestito</span>
                  {row.managed}
                </p>
                <p>
                  <span>In codice</span>
                  {row.code}
                </p>
              </div>
            ))}
          </div>
          <p className="compare-note">
            Restano dubbi? <Link className="text-link" href="/faq">Le FAQ rispondono alle domande più comuni <span aria-hidden="true">↗</span></Link>
          </p>
        </div>
      </section>

      <section className="shell section">
        <div className="cta-panel" data-reveal>
          <div className="cta-panel__content">
            <span className="eyebrow">Pronto a entrare in possesso del progetto?</span>
            <h2>Raccontami cosa vuoi realizzare.</h2>
            <p>
              Capiamo insieme se la consegna in codice è la strada giusta. Se preferisci, possiamo partire dal Sito Gestito e passare al codice più avanti.
            </p>
            <Link className="button-link button-link--light" href="/contatti">
              Parliamone <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
