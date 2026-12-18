import Link from 'next/link';
import FaqAccordion from '@/components/marketing/FaqAccordion';
import PageHero from '@/components/marketing/PageHero';
import PhotoSlot from '@/components/marketing/PhotoSlot';
import JsonLd from '@/components/seo/JsonLd';
import { faqAnswerToPlain, faqQuestions } from '@/lib/faq';
import { pageMetadata } from '@/lib/seo';
import { sitePhotos } from '@/lib/site-photos';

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
      <PageHero
        copy={<>Se hai un’esigenza specifica, possiamo parlarne durante una prima chiacchierata senza impegno.</>}
        eyebrow="Domande frequenti"
        title={<>Qualche risposta, <em>prima di iniziare.</em></>}
      />

      <section className="shell faq-section">
        <div className="with-photo">
          <PhotoSlot alt={sitePhotos.faqPage.alt} shape="blob" src={sitePhotos.faqPage.src} />
          <div aria-label="Domande frequenti" className="faq-list">
            <FaqAccordion />
            <Link className="text-link faq-contact" href="/contatti">
              Vai ai contatti <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
