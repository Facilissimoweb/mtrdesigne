'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useCookieConsent } from './CookieConsent';
import PagePreview from './PagePreview';

const categories = ['Tutti', 'Landing Page', 'Web App', 'Siti Vetrina', 'Identità Visiva'] as const;
type ProjectCategory = (typeof categories)[number];

function canLoadProjectUrl(url: string | undefined, externalContentAllowed: boolean): boolean {
  if (!url) return false;
  const isRelativeUrl = !/^[a-z][a-z\d+.-]*:/i.test(url) && !url.startsWith('//');
  const isExternalWebUrl = /^https?:\/\//i.test(url) || url.startsWith('//');
  return isRelativeUrl || (isExternalWebUrl && externalContentAllowed);
}

/** Pagine locali del sito: si possono mostrare in anteprima senza consenso. */
function localPageUrl(project: { previewUrl?: string; landingUrl?: string }): string | undefined {
  const url = project.previewUrl ?? project.landingUrl;
  return url && url.startsWith('/') ? url : undefined;
}

const projects: {
  name: string;
  category: Exclude<ProjectCategory, 'Tutti'>;
  kicker?: string;
  description: ReactNode;
  artwork: string;
  deviceMockup?: boolean;
  detail?: string;
  coverImage?: string;
  previewImage?: string;
  previewImageFit?: 'contain' | 'cover';
  previewUrl?: string;
  previewWidth?: number;
  previewHeight?: number;
  landingUrl?: string;
  openLabel?: string;
  embedPreview?: boolean;
  allowSameOrigin?: boolean;
  isConcept?: boolean;
  highlights?: string[];
}[] = [
  {
    name: 'Terra Forma · Identità Visiva',
    category: 'Identità Visiva',
    description: <>La costruzione del marchio Terra Forma, dal segno geometrico <strong>all’identità visiva completa</strong></>,
    kicker: 'Brand system',
    artwork: 'terra',
    deviceMockup: true,
    previewImage: '/terra-forma.webp',
    landingUrl: '/terra-forma-identita.html',
    openLabel: 'Apri il canvas di identità',
    highlights: [
      'Costruzione geometrica del marchio e varianti del logotipo',
      'Palette cromatica materica e sistema tipografico',
      'Applicazioni digitali, line art e packaging',
    ],
  },
  {
    name: 'Terra Forma · Shop Online',
    category: 'Web App',
    description: <>Un’esperienza di acquisto rapida per la collezione <strong>Terra Forma</strong></>,
    kicker: 'E-commerce',
    artwork: 'terra',
    deviceMockup: true,
    previewImage: '/terra-forma.webp',
    previewUrl: '/terra-forma-shop.html',
    openLabel: 'Apri lo shop',
    highlights: [
      'Ricerca rapida e filtri per categoria e smalto',
      'Aggiunta rapida al carrello e lista dei preferiti',
      'Riepilogo del carrello e flusso di checkout dimostrativo',
      'Schede prodotto con varianti e dettagli della ceramica',
    ],
  },
  {
    name: 'Terra Forma · Landing',
    category: 'Landing Page',
    description: <>Un’esperienza digitale per la ceramica artigianale <strong>Terra Forma</strong></>,
    kicker: 'Narrazione',
    artwork: 'terra',
    deviceMockup: true,
    previewImage: '/terra-forma.webp',
    landingUrl: '/terra-forma-ceramica.html',
    openLabel: 'Apri la landing page',
    highlights: [
      'Collezione interattiva di ceramiche artigianali',
      'Identità visiva ispirata a materiali e colori naturali',
      'Dettagli di prodotto, filosofia del brand e cura del packaging',
    ],
  },
  {
    name: 'A.M.A. La Pizza',
    category: 'Siti Vetrina',
    description: <>Sito vetrina e <strong>logo riprogettati da me</strong> quando lavoravo come Facilissimo Web</>,
    kicker: 'Sito vetrina',
    artwork: 'amala',
    coverImage: '/ama-la-pizza-preview.jpeg',
    landingUrl: 'https://amalapizza.it/',
    openLabel: 'Visita il sito A.M.A. La Pizza',
    embedPreview: false,
    isConcept: false,
    highlights: [
      'Progettazione e realizzazione del sito vetrina per A.M.A. La Pizza',
      'Riprogettazione del logo del locale',
      'Contenuti aggiornabili in autonomia dal cliente',
      'Lavoro realizzato da me quando la mia attività si chiamava Facilissimo Web',
    ],
  },
  {
    name: 'Rù · Biblioteca Digitale',
    category: 'Web App',
    description: <>La tua biblioteca digitale personale: trova libri, importa testi gratuiti o file personali e conserva <strong>progressi, segnalibri e appunti</strong>.</>,
    kicker: 'App in produzione',
    artwork: 'ru',
    deviceMockup: true,
    previewImage: '/ru-logo.webp',
    previewImageFit: 'contain',
    previewUrl: 'https://libreria1.vercel.app/',
    previewWidth: 430,
    previewHeight: 2400,
    openLabel: 'Apri Rù',
    allowSameOrigin: true,
    isConcept: false,
    highlights: [
      'Ricerca e scoperta di libri',
      'Aggiunta di testi gratuiti e file personali',
      'Lettura integrata e salvataggio dei progressi',
      'Segnalibri e appunti personali',
    ],
  },
  {
    name: 'Carta Viva',
    category: 'Identità Visiva',
    description: <>Un sistema visivo <strong>essenziale e riconoscibile</strong></>,
    kicker: 'Sistema visivo',
    artwork: 'carta',
    detail:
      'Carta Viva è un concept di identità visiva per una piccola cartoleria artigianale: un marchio ridotto all’essenziale, costruito su un serif morbido, una palette di terre e un segno di carta piegata che vive su carta intestata, etichette e confezioni.',
    highlights: [
      'Logotipo serif con variante corsiva per gli usi più morbidi',
      'Palette di terre e carta, pensata per la stampa su materiali naturali',
      'Applicazioni su etichette, carta intestata e confezioni',
    ],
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
  const [previewMode, setPreviewMode] = useState<'overview' | 'live'>('overview');
  const hasPreview = Boolean(activeProject?.previewUrl || activeProject?.landingUrl);
  const hasEmbeddedPreview = hasPreview && activeProject?.embedPreview !== false;
  const activePreviewUrl = activeProject?.previewUrl ?? activeProject?.landingUrl;
  const canLoadActivePreview = canLoadProjectUrl(activePreviewUrl, externalContentAllowed);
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
        {visibleProjects.map((project) => {
          const projectLink = project.previewUrl ?? project.landingUrl;
          const openProject = (event: MouseEvent<HTMLButtonElement>) => {
            openerRef.current = event.currentTarget;
            setActiveProject(project);
          };

          return (
          <article className="project-card" data-reveal key={project.name}>
            <div className="project-card__media">
            <div
              className={`project-art project-art--${project.artwork}${project.deviceMockup || project.coverImage ? ' project-art--phone' : ''}`}
              aria-hidden="true"
            >
              {project.deviceMockup || project.coverImage ? (
                <div className="project-art__device">
                  <div className="project-art__screen">
                    {project.coverImage ? (
                      <Image
                        alt=""
                        className="project-art__image"
                        fill
                        sizes="(max-width: 699px) 85vw, 190px"
                        src={project.coverImage}
                      />
                    ) : localPageUrl(project) ? (
                      <PagePreview
                        src={localPageUrl(project) as string}
                        title={`Anteprima ${project.name}`}
                        virtualHeight={2600}
                        virtualWidth={1180}
                      />
                    ) : project.previewImage ? (
                      <Image
                        alt=""
                        className={`project-art__image${project.previewImageFit === 'contain' ? ' project-art__image--contain' : ''}`}
                        fill
                        sizes="(max-width: 699px) 85vw, 190px"
                        src={project.previewImage}
                      />
                    ) : null}
                  </div>
                </div>
              ) : project.previewImage ? (
                <Image
                  alt=""
                  className="project-art__image"
                  fill
                  sizes="(min-width: 900px) 30vw, 100vw"
                  src={project.previewImage}
                />
              ) : project.artwork === 'carta' ? (
                <span className="project-art__brand">
                  <span className="project-art__brand-name">
                    Carta <em>Viva</em>
                  </span>
                  <span aria-hidden="true" className="project-art__brand-rule" />
                  <span aria-hidden="true" className="project-art__brand-swatches">
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
              ) : (
                <span className="project-art__shape" />
              )}
            </div>
            {(project.detail || projectLink) && (
              <button
                aria-label={projectLink ? `Apri il progetto: ${project.name}` : `Leggi l'approfondimento: ${project.name}`}
                className="project-card__trigger"
                onClick={openProject}
                type="button"
              />
            )}
            </div>
            <div className="project-card__details showcase__details">
              <span className="showcase__detail-eyebrow">
                {project.kicker ?? project.category} ·{' '}
                {project.isConcept === false ? 'Progetto realizzato' : 'Concept'}
              </span>
              <h3>{project.name}</h3>
              <p className="showcase__summary">{project.description}</p>
              {project.highlights && (
                <ul className="showcase__highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
              {projectLink ? (
                <a className="button-link" href={projectLink} rel="noopener noreferrer" target="_blank">
                  {project.openLabel ?? 'Apri il progetto'} <span aria-hidden="true">↗</span>
                </a>
              ) : project.detail ? (
                <button className="button-link" onClick={openProject} type="button">
                  Leggi l’approfondimento <span aria-hidden="true">↗</span>
                </button>
              ) : null}
            </div>
          </article>
          );
        })}
      </div>
      <p className="concept-note">
        Il portfolio raccoglie <strong>concept dimostrativi e lavori realizzati per clienti</strong>, indicati come tali nelle schede.
      </p>
      {activeProject && (
        <div
          className={`pillar-modal-backdrop${hasEmbeddedPreview ? ' pillar-modal-backdrop--preview' : ''}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            aria-labelledby="project-modal-title"
            aria-modal="true"
            className={`pillar-modal project-modal${hasEmbeddedPreview ? ' project-modal--preview' : ''}`}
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
            <span className="eyebrow">
              {activeProject.category} · {activeProject.isConcept === false ? 'Progetto realizzato' : 'Concept'}
            </span>
            <h2 id="project-modal-title">{activeProject.name}</h2>
            {activeProject.previewUrl || activeProject.landingUrl ? (
              <>
                {activeProject.highlights && (
                  <details className="project-modal__features">
                    <summary>
                      {activeProject.previewUrl ? 'Caratteristiche principali' : 'Dettagli del progetto'}
                    </summary>
                    <ul className="project-modal__highlights">
                      {activeProject.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </details>
                )}
                {hasPreview && (
                  <div className="project-modal__toolbar">
                    {canLoadActivePreview ? (
                      <a
                        className="project-modal__app-link"
                        href={activePreviewUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {activeProject.openLabel ?? (activeProject.previewUrl
                          ? 'Apri l’app in una scheda dedicata'
                          : 'Apri la landing in una scheda dedicata')}{' '}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <button className="project-modal__app-link" onClick={openCookiePreferences} type="button">
                        {activeProject.embedPreview === false
                          ? 'Gestisci il consenso per visitare il sito'
                          : 'Gestisci il consenso per aprire l’anteprima'}
                      </button>
                    )}
                    {hasEmbeddedPreview && canLoadActivePreview && (
                      <div aria-label="Modalità di anteprima" className="project-modal__viewmodes" role="group">
                        <button
                          aria-pressed={previewMode === 'overview'}
                          className="project-modal__viewmode"
                          onClick={() => setPreviewMode('overview')}
                          type="button"
                        >
                          Vista d’insieme
                        </button>
                        <button
                          aria-pressed={previewMode === 'live'}
                          className="project-modal__viewmode"
                          onClick={() => setPreviewMode('live')}
                          type="button"
                        >
                          Naviga
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {hasEmbeddedPreview && (
                  <div className={`project-modal__embed${hasPreview ? ' project-modal__embed--preview' : ''}`}>
                    {canLoadActivePreview ? (
                      previewMode === 'overview' && activeProject.previewUrl ? (
                        <PagePreview
                          eager
                          scrollable
                          sandbox={activeProject.allowSameOrigin
                            ? 'allow-scripts allow-forms allow-same-origin'
                            : 'allow-scripts allow-forms'}
                          maxScale={activeProject.previewWidth ? 1 : undefined}
                          src={activeProject.previewUrl}
                          title={`Anteprima ${activeProject.name}`}
                          virtualHeight={activeProject.previewHeight ?? 3200}
                          virtualWidth={activeProject.previewWidth}
                        />
                      ) : (
                        <iframe
                          allow="fullscreen"
                          allowFullScreen
                          loading="lazy"
                          sandbox={activeProject.allowSameOrigin
                            ? 'allow-scripts allow-forms allow-same-origin'
                            : 'allow-scripts allow-forms'}
                          src={activeProject.previewUrl ?? activeProject.landingUrl}
                          title={`Anteprima ${activeProject.name}`}
                        />
                      )
                    ) : (
                      <div className="project-modal__blocked">
                        <p>Per caricare questa anteprima occorre consentire i contenuti esterni.</p>
                        <button className="cookie-button cookie-button--primary" onClick={openCookiePreferences} type="button">
                          Gestisci preferenze
                        </button>
                      </div>
                    )}
                  </div>
                )}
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
