import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/marketing/PageHero';
import ServiceList from '@/components/marketing/ServiceList';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Servizi & Formule',
  description:
    'Consulenza UX/UI, siti web e web app su misura, formula Sito Gestito, identità visiva e gestione di siti CMS esistenti. Prezzi di partenza.',
  path: '/servizi',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        copy={<>Dalla prima intuizione alla presenza online completa, <strong>scegliamo insieme ciò che serve davvero</strong> al tuo progetto.</>}
        eyebrow="Servizi & Formule"
        image={{ src: '/images/pages/servizi-hero.webp', priority: true }}
        fullBleed
        title={<>Le idee migliori meritano <em>la forma giusta.</em></>}
      />

      <section className="shell service-section" aria-label="Servizi disponibili">
        <ServiceList />
      </section>

      <section className="shell service-note" data-reveal>
        <div className="service-note__content">
          <h2>Una formula davvero su misura.</h2>
          <p>
            Ogni attività ha tempi e necessità diversi. Per questo definisco insieme a te <strong>obiettivi, contenuti e modalità di collaborazione</strong>, con un percorso chiaro fin dall’inizio.
          </p>
        </div>
        <Image
          alt="Wireframe, palette colori e mockup di un sito web sul tavolo di lavoro"
          className="service-note__image"
          height={880}
          sizes="(min-width: 700px) 45vw, 100vw"
          src="/images/pages/servizi-note.webp"
          width={1184}
        />
      </section>

      <section className="shell section">
        <div className="cta-panel" data-reveal>
          <div className="cta-panel__content">
            <span className="eyebrow">Da dove cominciamo?</span>
            <h2>Raccontami cosa vuoi realizzare.</h2>
            <Link className="button-link button-link--light" href="/contatti">
              Parliamone <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
