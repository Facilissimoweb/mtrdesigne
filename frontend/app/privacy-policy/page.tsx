import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy policy',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="shell page-intro">
        <span className="eyebrow">Informative</span>
        <h1 className="display-title">Informativa sulla <em>privacy.</em></h1>
        <p className="page-intro__copy">
          Informazioni sul trattamento dei dati durante la navigazione e l’uso delle anteprime del portfolio.
        </p>
      </section>

      <section className="shell legal-content">
        <p className="legal-notice">
          Bozza iniziale da completare e verificare prima della pubblicazione. L’indirizzo professionale del titolare
          e le modalità definitive di gestione dei servizi esterni sono ancora da confermare.
        </p>

        <article className="legal-section">
          <h2>Titolare del trattamento</h2>
          <p>
            Maria Teresa Rogani · P. IVA 02136780430. Email:{' '}
            <a href="mailto:info@mtrdesgn.me">info@mtrdesgn.me</a> (casella da attivare e verificare).
            Indirizzo professionale: <strong>[da completare]</strong>.
          </p>
        </article>

        <article className="legal-section">
          <h2>Dati e modulo contatti</h2>
          <p>
            Il modulo presente sul sito è attualmente dimostrativo: la compilazione non invia né archivia i dati.
            Non inserire informazioni personali in attesa che il modulo venga collegato a un servizio di invio.
          </p>
        </article>

        <article className="legal-section">
          <h2>Anteprima dell’app Flusso</h2>
          <p>
            La demo Flusso salva i movimenti inseriti nel localStorage del browser, sul dispositivo utilizzato.
            Secondo l’implementazione attuale, questi dati non vengono inviati a un server. Evita comunque di
            inserire dati finanziari reali o informazioni riservate. Puoi cancellarli dalle impostazioni dati del
            browser o usando il comando di ripristino presente nella demo.
          </p>
        </article>

        <article className="legal-section">
          <h2>Contenuti e risorse di terze parti</h2>
          <p>
            Le anteprime si caricano solo dopo il consenso ai contenuti esterni. A quel punto il browser si
            collega a Canva per il progetto Moka Delo e a Google Fonts, Tailwind CSS CDN, Lucide e D3.js per
            la demo Flusso. Tali fornitori possono ricevere dati tecnici della connessione e applicano le
            proprie informative. Il sito non integra attualmente strumenti di analytics o marketing.
          </p>
        </article>

        <article className="legal-section">
          <h2>Preferenze</h2>
          <p>
            La scelta del banner viene salvata nel localStorage del browser e può essere modificata in qualsiasi
            momento dal link “Preferenze cookie” nel footer.
          </p>
        </article>

        <article className="legal-section">
          <h2>Diritti e aggiornamenti</h2>
          <p>
            Per richieste relative ai dati personali puoi scrivere all’indirizzo indicato sopra dopo averne
            verificato l’attivazione. Questa informativa dovrà essere aggiornata se verranno attivati l’invio
            del modulo, strumenti di analisi o nuove integrazioni.
          </p>
          <p>Ultimo aggiornamento: 4 dicembre 2026.</p>
        </article>
      </section>
    </>
  );
}
