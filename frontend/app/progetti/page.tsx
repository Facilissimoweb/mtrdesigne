import ProjectGrid from '@/components/marketing/ProjectGrid';
import RuShowcase from '@/components/marketing/RuShowcase';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Progetti',
  description:
    'Una selezione di concept e progetti realizzati: landing page, web app, siti vetrina e identità visive pensate per le persone.',
  path: '/progetti',
});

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
      <section className="shell feature-section" aria-label="Progetto in evidenza: Rù">
        <RuShowcase />
      </section>
      <section className="shell portfolio-section" aria-label="Portfolio filtrabile">
        <ProjectGrid />
      </section>
    </>
  );
}
