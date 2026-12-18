import PageHero from '@/components/marketing/PageHero';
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
      <PageHero
        copy={<>Una raccolta di direzioni creative tra esperienze digitali, siti vetrina e identità visive. <strong>Ogni progetto comincia dalle persone a cui si rivolge.</strong></>}
        eyebrow="Portfolio · Casi studio"
        image={{ src: '/images/visual-design-studio.webp', priority: true }}
        title={<>Progetti pensati per <em>farsi ricordare.</em></>}
      />
      <section className="shell feature-section" aria-label="Progetto in evidenza: Rù">
        <RuShowcase />
      </section>
      <section className="shell portfolio-section" aria-label="Portfolio filtrabile">
        <ProjectGrid />
      </section>
    </>
  );
}
