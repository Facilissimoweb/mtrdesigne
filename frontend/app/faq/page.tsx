import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'FAQ',
};

const questions = [
  {
    question: 'A chi si rivolgono i servizi?',
    answer:
      'Accompagno professioniste, piccole attività e realtà che vogliono presentarsi online con chiarezza e un’identità visiva coerente.',
  },
  {
    question: 'Di quali servizi ti occupi?',
    answer:
      'Consulenza strategica e UX/UI, siti web e web app, la formula Sito Gestito e progetti di identità visiva e grafica.',
  },
  {
    question: 'Come inizia una collaborazione?',
    answer:
      'Si parte da una conversazione senza impegno per mettere a fuoco obiettivi, persone e priorità. Da lì definiamo insieme la direzione e i prossimi passi.',
  },
  {
    question: 'Lavori anche con clienti fuori da Macerata?',
    answer:
      'Sì. La base è a Macerata, ma il lavoro online è disponibile in tutta Italia.',
  },
  {
    question: 'Quanto costa e quanto tempo serve?',
    answer:
      'Costi e tempi dipendono da obiettivi, contenuti e complessità del progetto. Vengono definiti insieme dopo aver chiarito le esigenze; non ci sono tariffe o scadenze standard indicate sul sito.',
  },
  {
    question: 'La demo Flusso salva i dati inseriti?',
    answer:
      'Sì, li salva nel localStorage del browser sul dispositivo in uso; il codice attuale non li invia a un server. È una demo: non inserire dati finanziari reali o informazioni riservate.',
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="shell page-intro">
        <span className="eyebrow">Domande frequenti</span>
        <h1 className="display-title">Qualche risposta, <em>prima di iniziare.</em></h1>
        <p className="page-intro__copy">
          Se hai un’esigenza specifica, possiamo parlarne durante una prima chiacchierata senza impegno.
        </p>
      </section>

      <section className="shell faq-list" aria-label="Domande frequenti">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <Link className="text-link faq-contact" href="/contatti">
          Vai ai contatti <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  );
}
