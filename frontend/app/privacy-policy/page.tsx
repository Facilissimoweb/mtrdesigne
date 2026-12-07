import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy policy',
  description:
    'Informativa sul trattamento dei dati personali durante la navigazione del sito e l’uso delle anteprime del portfolio.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Informative</span>
        <h1 className="display-title">Informativa sulla <em>privacy.</em></h1>
        <p className="page-intro__copy">
          Informazioni sul trattamento dei dati durante la navigazione e l’uso delle anteprime del portfolio.
        </p>
      </section>

      <section className="shell legal-content" data-reveal>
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
            Compilando il modulo, i dati inseriti vengono usati per preparare un messaggio su WhatsApp. Non vengono
            inviati dal sito: si apre WhatsApp e il messaggio viene trasmesso solo se premi “Invia” nell’app.
            Dopo l’invio, il trattamento avviene secondo l’informativa di WhatsApp.
          </p>
        </article>

        <article className="legal-section">
          <h2>App e anteprime locali</h2>
          <p>
            Le pagine Terra Forma sono file HTML serviti da questo sito e non richiedono l’accettazione di
            contenuti esterni per essere visualizzate. Lo shop è dimostrativo: il checkout mostra una conferma
            simulata e non invia ordini o dati a un server.
          </p>
        </article>

        <article className="legal-section">
          <h2>Risorse di terze parti</h2>
          <p>
            Anche se le pagine Terra Forma sono ospitate sul sito, richiamano attualmente Google Fonts, Tailwind
            CSS CDN e immagini Unsplash. Quando vengono caricate, questi fornitori possono ricevere dati tecnici
            della connessione e applicano le proprie informative. Il consenso richiesto dal sito riguarda invece
            le anteprime il cui indirizzo è direttamente ospitato su un dominio esterno. I pulsanti di condivisione
            degli articoli aprono WhatsApp, LinkedIn o Facebook solo quando li selezioni; il servizio scelto riceve
            l’indirizzo dell’articolo secondo le proprie informative.
          </p>
        </article>

        <article className="legal-section">
          <h2>Chat con assistente AI</h2>
          <p>
            Se invii un messaggio nella chat, il testo della conversazione viene trasmesso a Groq per generare
            una risposta. La chat non salva la conversazione nel sito; l’indirizzo IP viene usato temporaneamente
            in memoria per limitare gli invii e non viene archiviato in un database. Groq e il provider che
            ospita il sito possono trattare dati tecnici secondo le rispettive informative. Non inserire dati
            personali o sensibili nella chat. Il pulsante WhatsApp apre un messaggio che viene inviato solo dopo
            la tua conferma nell’app. Per maggiori informazioni consulta l’
            <a href="https://groq.com/privacy-policy/" rel="noopener noreferrer" target="_blank">informativa privacy di Groq</a>.
          </p>
        </article>

        <article className="legal-section">
          <h2>Preferenze</h2>
          <p>
            La preferenza sulle anteprime ospitate su domini esterni viene salvata nel localStorage del browser e
            può essere modificata in qualsiasi momento dal link “Preferenze cookie” nel footer. Le pagine locali
            restano accessibili senza tale preferenza.
          </p>
        </article>

        <article className="legal-section">
          <h2>Diritti e aggiornamenti</h2>
          <p>
            Per richieste relative ai dati personali puoi scrivere all’indirizzo indicato sopra dopo averne
            verificato l’attivazione. Questa informativa dovrà essere aggiornata se verranno attivati l’invio
            del modulo, strumenti di analisi o nuove integrazioni.
          </p>
          <p>Ultimo aggiornamento: 6 dicembre 2026.</p>
        </article>
      </section>
    </>
  );
}
