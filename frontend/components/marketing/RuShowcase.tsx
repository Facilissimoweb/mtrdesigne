'use client';

import Image from 'next/image';
import { useCookieConsent } from './CookieConsent';
import PagePreview from './PagePreview';

const RU_URL = 'https://libreria1.vercel.app/';

const highlights = [
  'Ricerca e scoperta di libri, con schede e suggerimenti',
  'Importazione di testi gratuiti e di file personali',
  'Lettura integrata con salvataggio dei progressi',
  'Segnalibri e appunti raccolti per ogni libro',
];

export default function RuShowcase() {
  const { externalContentAllowed, openCookiePreferences } = useCookieConsent();

  return (
    <div className="showcase showcase--solo">
      <div className="showcase__stage">
        {externalContentAllowed ? (
          <a
            aria-label="Apri Rù a dimensione piena"
            className="showcase__device"
            href={RU_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span aria-hidden="true" className="showcase__device-bar" />
            <span className="showcase__device-screen showcase__device-screen--app">
              <PagePreview
                sandbox="allow-scripts allow-forms allow-same-origin"
                src={RU_URL}
                title="Anteprima di Rù"
                virtualHeight={932}
                virtualWidth={430}
              />
            </span>
          </a>
        ) : (
          <div className="showcase__device">
            <span aria-hidden="true" className="showcase__device-bar" />
            <span className="showcase__device-screen showcase__device-screen--app">
              <span className="showcase__poster">
                <Image
                  alt=""
                  className="showcase__poster-logo"
                  height={220}
                  src="/ru-logo.webp"
                  width={220}
                />
                <span className="showcase__poster-copy">
                  L’anteprima del sito reale di Rù si carica solo con il consenso ai contenuti
                  esterni.
                </span>
                <button
                  className="cookie-button cookie-button--primary"
                  onClick={openCookiePreferences}
                  type="button"
                >
                  Attiva l’anteprima
                </button>
              </span>
            </span>
          </div>
        )}
        <p className="showcase__stage-note">
          <span aria-hidden="true">↗</span> Sito vetrina reale, in produzione: tocca il telefono
          per aprire Rù a dimensione piena.
        </p>
      </div>

      <div className="showcase__details">
        <span className="showcase__detail-eyebrow">
          Web app · Progetto realizzato, in produzione
        </span>
        <h2>Rù · la tua biblioteca digitale</h2>
        <p className="showcase__summary">
          Un’app che ho progettato e sviluppo: cerca libri, importa testi gratuiti o i tuoi file e
          ritrova ogni sera <strong>la pagina in cui eri rimasto</strong>.
        </p>
        <ul className="showcase__highlights">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <a className="button-link" href={RU_URL} rel="noopener noreferrer" target="_blank">
          Apri Rù <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
