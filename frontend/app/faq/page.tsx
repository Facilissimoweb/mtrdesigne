import Link from 'next/link';
import FaqAccordion from '@/components/marketing/FaqAccordion';
import JsonLd from '@/components/seo/JsonLd';
import { faqAnswerToPlain, faqQuestions } from '@/lib/faq';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'FAQ',
  description:
    'Risposte su servizi, collaborazione, tempi, costi e uso dell’intelligenza artificiale nei progetti.',
  path: '/faq',
});

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqQuestions.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: faqAnswerToPlain(answer) },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqStructuredData} />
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
