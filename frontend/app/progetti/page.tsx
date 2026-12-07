import type { Metadata } from 'next';
import ProjectGrid from '@/components/marketing/ProjectGrid';

export const metadata: Metadata = {
  title: 'Progetti',
};

export default function ProjectsPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Portfolio · Casi studio</span>
        <h1 className="display-title">Progetti pensati per <em>farsi ricordare.</em></h1>
        <p className="page-intro__copy">
          Una raccolta di direzioni creative tra esperienze digitali, siti vetrina e identità visive. <strong>Ogni progetto comincia dalle persone a cui si rivolge.</strong>
        </p>
      </section>
      <section className="shell portfolio-section" aria-label="Portfolio filtrabile">
        <ProjectGrid />
      </section>
    </>
  );
}
