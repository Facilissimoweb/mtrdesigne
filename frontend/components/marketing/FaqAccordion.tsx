import { faqQuestions } from '@/lib/faq';

export default function FaqAccordion() {
  return faqQuestions.map(({ question, answer }) => (
    <details className="faq-item" data-reveal key={question}>
      <summary>{question}</summary>
      <p>{answer}</p>
    </details>
  ));
}
