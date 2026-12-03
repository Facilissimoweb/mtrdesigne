'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const pillars = [
  {
    number: '01',
    title: 'Prima le persone',
    text: <>Ascolto ciò che ti serve e progetto esperienze <strong>accessibili, intuitive e vicine alle persone</strong>.</>,
    details: [
      {
        title: 'Dialogo senza gergo tecnico',
        text: 'traduco le esigenze della tua attività in scelte concrete, spiegando ogni passaggio in modo chiaro e trasparente.',
      },
      {
        title: 'Percorsi intuitivi per chi naviga',
        text: 'organizzo contenuti e azioni affinché chi visita il sito trovi subito ciò che cerca, senza ostacoli o confusione.',
      },
      {
        title: 'Accessibilità reale su ogni schermo',
        text: 'progetto interfacce leggibili, comode da usare soprattutto da smartphone e pensate per accogliere ogni tipo di utente.',
      },
    ],
  },
  {
    number: '02',
    title: 'Bellezza con un perché',
    text: <>Ogni scelta visiva ha un obiettivo: <strong>raccontare il tuo valore</strong> e rendere il messaggio riconoscibile.</>,
    details: [
      {
        title: 'Identità visiva su misura',
        text: 'colori, tipografia e spaziature nascono dalla personalità del tuo lavoro, evitando modelli standardizzati e anonimi.',
      },
      {
        title: 'Gerarchia e chiarezza del messaggio',
        text: "guido lo sguardo verso gli elementi che contano davvero, dando il giusto peso a parole, immagini e inviti all'azione.",
      },
      {
        title: 'Coerenza che genera fiducia',
        text: "un'immagine curata e riconoscibile comunica professionalità al primo sguardo e ti distingue nel tuo settore.",
      },
    ],
  },
  {
    number: '03',
    title: 'Soluzioni che durano',
    text: <>Un progetto <strong>curato, veloce e facile da gestire</strong>, costruito per crescere insieme alla tua attività.</>,
    details: [
      {
        title: 'Leggerezza e velocità di caricamento',
        text: 'codice pulito e struttura ottimizzata per offrire un’esperienza fluida e favorire il posizionamento sui motori di ricerca.',
      },
      {
        title: 'Autonomia e semplicità di gestione',
        text: 'strumenti essenziali per aggiornare testi e contenuti in autonomia, senza dipendere da interventi continui o macchinosi.',
      },
      {
        title: 'Architettura pronta a evolvere',
        text: 'una base solida e modulare che permette di aggiungere nuove funzioni o sezioni nel tempo, senza dover rifare tutto da capo.',
      },
    ],
  },
];

const whatsappNumber = '393793603321';

export default function Pillars() {
  const [activePillar, setActivePillar] = useState<(typeof pillars)[number] | null>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeDialog = useCallback(() => {
    setActivePillar(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!activePillar) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDialog();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePillar, closeDialog]);

  function openDialog(pillar: (typeof pillars)[number], button: HTMLButtonElement) {
    openerRef.current = button;
    setActivePillar(pillar);
  }

  return (
    <>
      <div className="pillars">
        {pillars.map((pillar) => (
          <article className="pillar" key={pillar.number}>
            <span className="pillar__number">{pillar.number}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.text}</p>
            <span aria-hidden="true" className="pillar__hint">Scopri di più <span>↗</span></span>
            <button
              aria-label={`Scopri di più: ${pillar.title}`}
              className="pillar__trigger"
              onClick={(event) => openDialog(pillar, event.currentTarget)}
              type="button"
            />
          </article>
        ))}
      </div>

      {activePillar && (
        <div
          className="pillar-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            aria-labelledby="pillar-modal-title"
            aria-modal="true"
            className="pillar-modal"
            ref={dialogRef}
            role="dialog"
            tabIndex={-1}
          >
            <button
              aria-label="Chiudi la finestra"
              className="pillar-modal__close"
              onClick={closeDialog}
              ref={closeButtonRef}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
            <span className="eyebrow">Il mio modo di lavorare · {activePillar.number}</span>
            <h2 id="pillar-modal-title">{activePillar.title}</h2>
            <ul className="pillar-modal__details">
              {activePillar.details.map((detail) => (
                <li key={detail.title}>
                  <strong>{detail.title}:</strong> {detail.text}
                </li>
              ))}
            </ul>
            <div className="pillar-modal__footer">
              <a
                className="pillar-modal__whatsapp"
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Ciao Teresa, vorrei saperne di più su ${activePillar.title.toLowerCase()}.`)}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Scrivimi su WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <p>Contatto diretto solo via WhatsApp · 379 360 3321</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
