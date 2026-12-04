'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useCookieConsent } from './CookieConsent';

const categories = ['Tutti', 'Landing Page', 'Web App', 'Siti Vetrina', 'Identità Visiva'] as const;
type ProjectCategory = (typeof categories)[number];

const projects: {
  name: string;
  category: Exclude<ProjectCategory, 'Tutti'>;
  description: ReactNode;
  artwork: string;
  detail?: string;
  previewImage?: string;
  previewUrl?: string;
  landingUrl?: string;
  highlights?: string[];
}[] = [
  {
    name: 'Ristorazione',
    category: 'Landing Page',
    description: <>Landing page di presentazione per il concept <strong>Moka Delo</strong></>,
    artwork: 'nido',
    previewImage: '/moka-delo-landing-page.png',
    landingUrl: 'https://www.canva.com/design/DAHcwGZS-qs/zsrJdHK216F6ZIN9GqVkPA/view?embed',
    highlights: [
      'Presentazione del concept Moka Delo e del suo universo legato al caffè',
      'Palette calda e materica: beige, marrone e rosa scuro',
      'Headline, immagini del prodotto e invito a scoprire di più',
    ],
  },
  {
    name: 'Flusso',
    category: 'Web App',
    description: <>Una dashboard interattiva per <strong>gestire i flussi di cassa</strong></>,
    artwork: 'lume',
    previewImage: '/flusso-cashflow-preview.png',
    previewUrl: '/flusso-cashflow.html',
    highlights: [
      'KPI per liquidità netta, entrate, uscite, medie e margine',
      'Grafico D3 interattivo con entrate, uscite e saldo cumulativo',
      'Simulatore What-If per stimare l’effetto della riduzione delle spese',
      'Movimenti modificabili, filtri, ricerca, salvataggio locale ed export CSV',
    ],
  },
  {
    name: 'Terra Forma',
    category: 'Identità Visiva',
    description: <>Un’identità <strong>ispirata alla materia naturale</strong></>,
    artwork: 'terra',
    previewImage: '/terra-forma.webp',
    detail: "Costruito attorno a palette materiche, tipografia espressiva e spaziature equilibrate per dare al progetto una voce riconoscibile e coerente su ogni punto di contatto. Ogni scelta visiva ha un ruolo preciso: valorizzare il messaggio, trasmettere solidità e restare chiara e gestibile anche nell'uso quotidiano.",
  },
  {
    name: 'Onda',
    category: 'Web App',
    description: <><strong>Contenuti e strumenti</strong> in un unico spazio</>,
    artwork: 'onda',
  },
  {
    name: 'Carta Viva',
    category: 'Identità Visiva',
    description: <>Un sistema visivo <strong>essenziale e riconoscibile</strong></>,
    artwork: 'carta',
  },
  {
    name: 'Studio Comune',
    category: 'Siti Vetrina',
    description: <>Una presenza online <strong>chiara per uno studio creativo</strong></>,
    artwork: 'studio',
  },
];

type ProjectGridProps = {
  limit?: number;
  showFilters?: boolean;
};

export default function ProjectGrid({
  limit,
  showFilters = true,
}: ProjectGridProps) {
  const { externalContentAllowed, openCookiePreferences } = useCookieConsent();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tutti');
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const visibleProjects = projects
    .filter((project) => activeCategory === 'Tutti' || project.category === activeCategory)
    .slice(0, limit);

  const closeDialog = useCallback(() => {
    setActiveProject(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!activeProject) return;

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
        'button:not([disabled]), a[href], summary, iframe',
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
  }, [activeProject, closeDialog]);

  return (
    <>
      {showFilters && (
        <div aria-label="Filtra i progetti per categoria" className="filter-list">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className="filter-button"
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <div className={`project-grid${limit ? ' project-grid--preview' : ''}`}>
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className={`project-art project-art--${project.artwork}`} aria-hidden="true">
              <span className="project-art__label">{project.category} · Concept</span>
              {project.previewImage ? (
                <Image
                  alt=""
                  className="project-art__image"
                  fill
                  sizes="(min-width: 900px) 30vw, 100vw"
                  src={project.previewImage}
                />
              ) : (
                <span className="project-art__shape" />
              )}
            </div>
            <div className="project-card__details">
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <span aria-hidden="true" className="project-card__arrow">↗</span>
            </div>
            {(project.detail || project.previewUrl || project.landingUrl) && (
              <button
                aria-label={project.previewUrl || project.landingUrl ? `Apri il progetto: ${project.name}` : `Leggi l'approfondimento: ${project.name}`}
                className="project-card__trigger"
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setActiveProject(project);
                }}
                type="button"
              />
            )}
          </article>
        ))}
      </div>
      <p className="concept-note">
        I progetti mostrati sono <strong>concept dimostrativi</strong>, creati per illustrare direzione creativa e approccio.
      </p>
      {activeProject && (
        <div
          className={`pillar-modal-backdrop${activeProject.previewUrl ? ' pillar-modal-backdrop--app' : ''}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            aria-labelledby="project-modal-title"
            aria-modal="true"
            className={`pillar-modal project-modal${activeProject.previewUrl ? ' project-modal--app' : ''}`}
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
            <span className="eyebrow">{activeProject.category} · Concept</span>
            <h2 id="project-modal-title">{activeProject.name}</h2>
            {activeProject.previewUrl || activeProject.landingUrl ? (
              <>
                {activeProject.highlights && activeProject.previewUrl && (
                  <details className="project-modal__features">
                    <summary>Caratteristiche principali</summary>
                    <ul className="project-modal__highlights">
                      {activeProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </details>
                )}
                {activeProject.highlights && !activeProject.previewUrl && (
                  <ul className="project-modal__highlights">
                    {activeProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
                {activeProject.previewUrl && (
                  externalContentAllowed ? (
                    <a
                      className="project-modal__app-link"
                      href={activeProject.previewUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Apri l’app in una scheda dedicata <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <button className="project-modal__app-link" onClick={openCookiePreferences} type="button">
                      Gestisci il consenso per aprire l’app
                    </button>
                  )
                )}
                <div className={`project-modal__embed${activeProject.previewUrl ? ' project-modal__embed--app' : ''}`}>
                  {externalContentAllowed ? (
                    <iframe
                      allow="fullscreen"
                      allowFullScreen
                      loading="lazy"
                      src={activeProject.previewUrl ?? activeProject.landingUrl}
                      title={`Anteprima ${activeProject.name}`}
                    />
                  ) : (
                    <div className="project-modal__blocked">
                      <p>Per caricare questa anteprima occorre consentire i contenuti esterni.</p>
                      <button className="cookie-button cookie-button--primary" onClick={openCookiePreferences} type="button">
                        Gestisci preferenze
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <p className="project-modal__detail">{activeProject.detail}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
