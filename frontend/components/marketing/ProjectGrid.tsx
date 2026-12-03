'use client';

import { useState, type ReactNode } from 'react';

const categories = ['Tutti', 'Web App', 'Siti Vetrina', 'Identità Visiva'] as const;
type ProjectCategory = (typeof categories)[number];

const projects: {
  name: string;
  category: Exclude<ProjectCategory, 'Tutti'>;
  description: ReactNode;
  artwork: string;
}[] = [
  {
    name: 'Nido',
    category: 'Siti Vetrina',
    description: <>Un luogo digitale <strong>caldo e accogliente</strong></>,
    artwork: 'nido',
  },
  {
    name: 'Lume',
    category: 'Web App',
    description: <>Un’esperienza <strong>semplice, pensata per le persone</strong></>,
    artwork: 'lume',
  },
  {
    name: 'Terra Forma',
    category: 'Identità Visiva',
    description: <>Un’identità <strong>ispirata alla materia naturale</strong></>,
    artwork: 'terra',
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
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tutti');
  const visibleProjects = projects
    .filter((project) => activeCategory === 'Tutti' || project.category === activeCategory)
    .slice(0, limit);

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
              <span className="project-art__shape" />
            </div>
            <div className="project-card__details">
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <span aria-hidden="true" className="project-card__arrow">↗</span>
            </div>
          </article>
        ))}
      </div>
      <p className="concept-note">
        I progetti mostrati sono <strong>concept dimostrativi</strong>, creati per illustrare direzione creativa e approccio.
      </p>
    </>
  );
}
