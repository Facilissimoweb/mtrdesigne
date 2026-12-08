import Image from 'next/image';
import Link from 'next/link';
import DeliveryComparison from '@/components/marketing/DeliveryComparison';
import PricingTable from '@/components/marketing/PricingTable';
import ServiceList from '@/components/marketing/ServiceList';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Servizi & Formule',
  description:
    'Consulenza UX/UI, siti web e web app su misura, formula Sito Gestito, identità visiva e gestione di siti CMS esistenti. Prezzi di partenza e prezzario.',
  path: '/servizi',
});

export default function ServicesPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Servizi & Formule</span>
        <h1 className="display-title">Le idee migliori meritano <em>la forma giusta.</em></h1>
        <p className="page-intro__copy">
          Dalla prima intuizione alla presenza online completa, <strong>scegliamo insieme ciò che serve davvero</strong> al tuo progetto.
        </p>
      </section>

      <section className="shell service-section" aria-label="Servizi disponibili">
        <ServiceList />
        <DeliveryComparison
          intro={
            <>
              Il progetto è sempre su misura: la differenza è in <strong>cosa resta a me dopo la consegna</strong>. Con il Sito Gestito non devi pensare alla parte tecnica; con la consegna in codice ricevi repository e deploy, e da lì gestisci tu o chi preferisci.
            </>
          }
        />
      </section>

      <section className="shell section" id="prezzi" aria-label="Prezzi">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">Prezzi</span>
            <h2 className="section-title">Prezzi chiari, <em>preventivo su misura.</em></h2>
          </div>
          <p className="section-heading__aside">
            I valori sono <strong>prezzi di partenza</strong>: il totale e cosa è incluso arrivano nel preventivo scritto, prima di decidere.
          </p>
        </div>
        <PricingTable />
      </section>

      <section className="shell service-note" data-reveal>
        <div className="service-note__content">
          <h2>Una formula davvero su misura.</h2>
          <p>
            Ogni attività ha tempi e necessità diversi. Per questo definisco insieme a te <strong>obiettivi, contenuti e modalità di collaborazione</strong>, con un percorso chiaro fin dall’inizio.
          </p>
        </div>
        <Image
          alt="Scrivania luminosa con laptop, monitor e piante"
          className="service-note__image"
          height={900}
          sizes="(min-width: 700px) 45vw, 100vw"
          src="/images/creative-workspace.webp"
          width={1200}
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
