'use client';

import Image from 'next/image';
import Link from 'next/link';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const CONSENT_STORAGE_KEY = 'mtrdesign-cookie-preferences';

type CookieConsentContextValue = {
  externalContentAllowed: boolean;
  openCookiePreferences: () => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function isStoredPreference(value: unknown): value is { externalContent: boolean } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'externalContent' in value &&
    typeof value.externalContent === 'boolean'
  );
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return context;
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [externalContentAllowed, setExternalContentAllowed] = useState(false);
  const [draftExternalContent, setDraftExternalContent] = useState(false);
  const [hasSavedPreference, setHasSavedPreference] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedPreference = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (savedPreference === null) {
        return;
      }

      const parsedPreference: unknown = JSON.parse(savedPreference);
      if (!isStoredPreference(parsedPreference)) {
        throw new Error('Stored cookie preference has an invalid format');
      }

      setExternalContentAllowed(parsedPreference.externalContent);
      setDraftExternalContent(parsedPreference.externalContent);
      setHasSavedPreference(true);
    } catch (error) {
      console.error('Unable to read cookie preferences:', error);
      setStorageError('Non è stato possibile leggere o salvare la preferenza in questo browser.');
    }
  }, []);

  function savePreferences(allowExternalContent: boolean) {
    setExternalContentAllowed(allowExternalContent);
    setDraftExternalContent(allowExternalContent);

    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ externalContent: allowExternalContent }),
      );
      setHasSavedPreference(true);
      setBannerOpen(false);
      setCustomizing(false);
      setStorageError(null);
    } catch (error) {
      console.error('Unable to save cookie preferences:', error);
      setStorageError('La preferenza non è stata salvata. Puoi continuare solo per questa visita.');
      setBannerOpen(true);
      setCustomizing(true);
    }
  }

  function openCookiePreferences() {
    setDraftExternalContent(externalContentAllowed);
    setCustomizing(true);
    setStorageError(null);
    setBannerOpen(true);
  }

  function continueForThisVisit() {
    setExternalContentAllowed(draftExternalContent);
    setHasSavedPreference(false);
    setBannerOpen(false);
    setCustomizing(false);
    setStorageError(null);
  }

  const contextValue = { externalContentAllowed, openCookiePreferences };

  return (
    <CookieConsentContext.Provider value={contextValue}>
      {children}
      {bannerOpen && (
        <aside aria-label="Preferenze cookie" className="cookie-banner" role="region">
          <div className="cookie-banner__copy">
                          <div className="brand cookie-banner__brand">
                <Image
                  alt="Logo M. Teresa Rogani"
                  className="cookie-banner__logo"
                  height={40}
                  src="/images/brand/logo-tipo.webp"
                  width={40}
                />
                <span>
                  M. Teresa Rogani
                  <small>Web Designer &amp; AI Developer</small>
                </span>
              </div>
            <h2>Le tue preferenze cookie</h2>
            <p>
              Le pagine locali sono sempre disponibili. Il consenso viene richiesto solo per anteprime ospitate
              direttamente su siti esterni; puoi cambiare scelta dal footer.
            </p>
            <Link href="/cookie-policy">Leggi la Cookie policy</Link>
          </div>

          {customizing ? (
            <div className="cookie-banner__settings">
              <label className="cookie-option">
                <input
                  checked={draftExternalContent}
                  onChange={(event) => setDraftExternalContent(event.currentTarget.checked)}
                  type="checkbox"
                />
                <span>
                  <strong>Contenuti esterni</strong>
                  <small>Consente di caricare anteprime ospitate direttamente su siti esterni, come Canva.</small>
                </span>
              </label>
              <div className="cookie-banner__actions">
                <button
                  className="cookie-button cookie-button--secondary"
                  onClick={() => savePreferences(false)}
                  type="button"
                >
                  Rifiuta non necessari
                </button>
                <button
                  className="cookie-button cookie-button--primary"
                  onClick={() => savePreferences(draftExternalContent)}
                  type="button"
                >
                  Salva preferenze
                </button>
                {hasSavedPreference && (
                  <button
                    className="cookie-button cookie-button--text"
                    onClick={() => {
                      setBannerOpen(false);
                      setCustomizing(false);
                    }}
                    type="button"
                  >
                    Annulla
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="cookie-banner__actions">
              <button
                className="cookie-button cookie-button--secondary"
                onClick={() => savePreferences(false)}
                type="button"
              >
                Rifiuta non necessari
              </button>
              <button
                className="cookie-button cookie-button--secondary"
                onClick={() => setCustomizing(true)}
                type="button"
              >
                Personalizza
              </button>
              <button
                className="cookie-button cookie-button--primary"
                onClick={() => savePreferences(true)}
                type="button"
              >
                Accetta tutti
              </button>
            </div>
          )}

          {storageError && (
            <p className="cookie-banner__error" role="alert">
              {storageError}{' '}
              <button className="cookie-button cookie-button--text" onClick={continueForThisVisit} type="button">
                Continua solo per questa visita
              </button>
            </p>
          )}
        </aside>
      )}
    </CookieConsentContext.Provider>
  );
}

export function CookiePreferencesButton() {
  const { openCookiePreferences } = useCookieConsent();

  return (
    <button className="cookie-preferences-button" onClick={openCookiePreferences} type="button">
      Preferenze cookie
    </button>
  );
}
