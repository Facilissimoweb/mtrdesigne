'use client';

import { useState } from 'react';

const categories = ['Tutti', 'Web App', 'Siti Vetrina', 'Identità Visiva'] as const;
type ProjectCategory = (typeof categories)[number];

const projects: {
  name: string;
  category: Exclude<ProjectCategory, 'Tutti'>;
  description: string;
  artwork: string;
}[] = [
  {
    name: 'Nido',
    category: 'Siti Vetrina',
    description: 'Un luogo digitale caldo e accogliente',
    artwork: 'nido',
  },
  {
    name: 'Lume',
    category: 'Web App',
    description: 'Un’esperienza semplice, pensata per le persone',
    artwork: 'lume',
  },
  {
    name: 'Terra Forma',
    category: 'Identità Visiva',
    description: 'Un’identità ispirata alla materia naturale',
    artwork: 'terra',
  },
  {
    name: 'Onda',
    category: 'Web App',
    description: 'Contenuti e strumenti in un unico spazio',
    artwork: 'onda',
  },
  {
    name: 'Carta Viva',
    category: 'Identità Visiva',
    description: 'Un sistema visivo essenziale e riconoscibile',
    artwork: 'carta',
  },
  {
    name: 'Studio Comune',
    category: 'Siti Vetrina',
    description: 'Una presenza online chiara per uno studio creativo',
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
        I progetti mostrati sono concept dimostrativi, creati per illustrare direzione creativa e approccio.
      </p>
    </>
  );
}
