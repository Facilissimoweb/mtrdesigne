import type { Metadata } from 'next';
import Link from 'next/link';
import FaqAccordion from '@/components/marketing/FaqAccordion';

export const metadata: Metadata = {
  title: 'FAQ',
};

export default function FaqPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Domande frequenti</span>
        <h1 className="display-title">Qualche risposta, <em>prima di iniziare.</em></h1>
        <p className="page-intro__copy">
          Se hai un’esigenza specifica, possiamo parlarne durante una prima chiacchierata senza impegno.
        </p>
      </section>

      <section className="shell faq-list" aria-label="Domande frequenti">
        <FaqAccordion />
        <Link className="text-link faq-contact" href="/contatti">
          Vai ai contatti <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  );
}
