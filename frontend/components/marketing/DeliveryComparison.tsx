import Link from 'next/link';
import type { ReactNode } from 'react';

type DeliveryComparisonProps = {
  intro: ReactNode;
  footerText?: string;
  link?: { href: string; label: string };
};

/**
 * Confronto tra le due formule di consegna: Sito Gestito (WaaS) e progetto
 * trasferito in codice. Le due schede sono uguali ovunque, mentre intro, nota
 * finale e link cambiano da pagina a pagina: /chi-sono rimanda alle formule,
 * /servizi le sta già descrivendo e non ha bisogno di un altro invito.
 */
export default function DeliveryComparison({ intro, footerText, link }: DeliveryComparisonProps) {
  return (
    <div className="delivery-panel" data-reveal>
      <div className="delivery-panel__intro">
        <span className="eyebrow">Due modi di avere il tuo sito</span>
        <h3>Sito Gestito o progetto tuo, in codice.</h3>
        <p>{intro}</p>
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
          <Link className="text-link delivery-option__link" href="/sito-in-codice">
            Cosa comprende la consegna <span aria-hidden="true">↗</span>
          </Link>
        </article>
      </div>

      {footerText && (
        <div className="delivery-panel__footer">
          <p>{footerText}</p>
          {link && (
            <Link className="text-link" href={link.href}>
              {link.label} <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
