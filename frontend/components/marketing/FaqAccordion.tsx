import { faqGroups, faqQuestions } from '@/lib/faq';

type FaqAccordionProps = {
  grouped?: boolean;
};

/** Renderizza una risposta FAQ con elenchi puntati e frasi chiave in grassetto. */
function FaqAnswer({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);

  return (
    <>
      {blocks.map((block, blockIndex) => {
        const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
        const isList = lines.length > 0 && lines.every((line) => /^[-•*]\s+/.test(line));

        if (isList) {
          return (
            <ul className="faq-answer__list" key={blockIndex}>
              {lines.map((line, itemIndex) => (
                <li key={itemIndex}>{renderInline(line.replace(/^[-•*]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p className="faq-answer__paragraph" key={blockIndex}>
            {renderInline(lines.join(' '))}
          </p>
        );
      })}
    </>
  );
}

function renderInline(text: string): (string | JSX.Element)[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const match = part.match(/^\*\*(.+)\*\*$/);
    if (match) {
      return <strong key={index}>{match[1]}</strong>;
    }
    return part;
  });
}

export default function FaqAccordion({ grouped = true }: FaqAccordionProps) {
  if (!grouped) {
    return (
      <>
        {faqQuestions.map(({ question, answer }) => (
          <details className="faq-item" data-reveal key={question}>
            <summary>{question}</summary>
            <div className="faq-answer">
              <FaqAnswer text={answer} />
            </div>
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
              <div className="faq-answer">
                <FaqAnswer text={answer} />
              </div>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}