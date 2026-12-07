import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Cookie policy',
  description:
    'Cookie policy: quali strumenti usa il sito, per quali finalità e come gestire le preferenze di consenso.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Informative</span>
        <h1 className="display-title">Cookie <em>policy.</em></h1>
        <p className="page-intro__copy">
          Informazioni sulle preferenze salvate nel browser e sulle anteprime del portfolio.
        </p>
      </section>

      <section className="shell legal-content" data-reveal>
        <p className="legal-notice">
          Bozza da verificare prima della pubblicazione, soprattutto rispetto alle risorse caricate dai servizi esterni.
        </p>

        <article className="legal-section">
          <h2>Cookie del sito</h2>
          <p>
            Nel codice attuale non risultano strumenti di analytics, pixel pubblicitari o cookie proprietari
            impostati per il tracciamento. La situazione dovrà essere verificata di nuovo se verranno aggiunti
            servizi o integrazioni.
          </p>
        </article>

        <article className="legal-section">
          <h2>Preferenze e app locali</h2>
          <p>
            La scelta relativa alle anteprime esterne viene salvata nel localStorage del browser, non in un cookie.
            Le pagine Terra Forma sono file del sito e si aprono senza accettare contenuti esterni; il checkout
            dello shop è dimostrativo e non invia ordini.
          </p>
        </article>

        <article className="legal-section">
          <h2>Scelta delle preferenze</h2>
          <p>
            La richiesta di consenso compare quando si tenta di aprire un’anteprima ospitata direttamente su un
            sito esterno. Le anteprime locali restano disponibili senza consenso. La scelta può essere modificata
            dal link “Preferenze cookie” nel footer.
          </p>
        </article>

        <article className="legal-section">
          <h2>Risorse di terze parti</h2>
          <p>
            Le pagine Terra Forma sono ospitate sul sito, ma attualmente richiamano risorse esterne come Google
            Fonts, Tailwind CSS CDN e immagini Unsplash. Queste richieste possono comunicare ai rispettivi
            fornitori dati tecnici di connessione. La preferenza del sito blocca le pagine incorporate da domini
            esterni, non le risorse richiamate da una pagina locale.
          </p>
        </article>

        <article className="legal-section">
          <h2>Gestione dal browser</h2>
          <p>
            Puoi consultare o cancellare cookie e dati locali dalle impostazioni del browser. La cancellazione
            dei dati locali rimuove anche la preferenza sulle anteprime esterne.
          </p>
          <p>Ultimo aggiornamento: 6 dicembre 2026.</p>
        </article>
      </section>
    </>
  );
}
