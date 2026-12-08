import { faqGroups, faqQuestions } from '@/lib/faq';

type FaqAccordionProps = {
  grouped?: boolean;
};

export default function FaqAccordion({ grouped = true }: FaqAccordionProps) {
  if (!grouped) {
    return (
      <>
        {faqQuestions.map(({ question, answer }) => (
          <details className="faq-item" data-reveal key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </>
    );
  }

  return (
    <>
      {faqGroups.map(({ title, questions }) => (
        <section className="faq-group" data-reveal key={title}>
          <h3 className="faq-group__title">{title}</h3>
          {questions.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}