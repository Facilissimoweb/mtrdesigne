import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie policy',
};

export default function CookiePolicyPage() {
  return (
    <>
      <section className="shell page-intro">
        <span className="eyebrow">Informative</span>
        <h1 className="display-title">Cookie <em>policy.</em></h1>
        <p className="page-intro__copy">
          Una nota iniziale sui cookie e sull’archiviazione locale usata dalle demo del portfolio.
        </p>
      </section>

      <section className="shell legal-content">
        <p className="legal-notice">
          Bozza da verificare prima della pubblicazione, soprattutto rispetto ai cookie eventualmente impostati
          dai servizi esterni incorporati.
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
          <h2>Archiviazione locale della demo Flusso</h2>
          <p>
            La demo Flusso usa il localStorage del browser per conservare i movimenti sul dispositivo. Il
            localStorage non è un cookie e, secondo il codice attuale, i dati non vengono inviati a un server.
            Puoi cancellarli dalle impostazioni dati del browser o con il comando di ripristino nella demo.
          </p>
        </article>

        <article className="legal-section">
          <h2>Scelta delle preferenze</h2>
          <p>
            Il banner permette di accettare o rifiutare i contenuti esterni e di modificare la scelta dal link
            “Preferenze cookie” nel footer. La preferenza viene salvata nel localStorage del browser; se non
            viene accordato il consenso, le anteprime esterne restano bloccate.
          </p>
        </article>

        <article className="legal-section">
          <h2>Servizi esterni</h2>
          <p>
            Le anteprime Canva e Flusso caricano contenuti e risorse da fornitori esterni, tra cui Canva,
            Google Fonts, Tailwind CSS CDN, Lucide e D3.js. Quando apri queste anteprime, tali fornitori
            possono usare tecnologie proprie secondo le rispettive policy. Il sito non controlla i cookie di
            terze parti.
          </p>
        </article>

        <article className="legal-section">
          <h2>Gestione dal browser</h2>
          <p>
            Puoi consultare o cancellare cookie e dati locali dalle impostazioni del browser. La cancellazione
            dei dati locali rimuove anche i movimenti salvati nella demo Flusso su quel dispositivo.
          </p>
          <p>Ultimo aggiornamento: 4 dicembre 2026.</p>
        </article>
      </section>
    </>
  );
}
