import { faqGroups, faqQuestions } from '@/lib/faq';

type FaqAccordionProps = {
  grouped?: boolean;
};

/** Renderizza una risposta FAQ con elenchi puntati e frasi chiave in grassetto. */
function FaqAnswer({ text }: { text: string }) {
  const lines = text.split('\n');
  const nodes: (JSX.Element)[] = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];
  let key = 0;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      nodes.push(
        <p className="faq-answer__paragraph" key={key++}>
          {renderInline(paragraphLines.join(' '))}
        </p>
      );
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      nodes.push(
        <ul className="faq-answer__list" key={key++}>
          {listItems.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line === '') {
      flushParagraph();
      flushList();
      continue;
    }
    const match = line.match(/^[-•*]\s+(.*)$/);
    if (match) {
      flushParagraph();
      listItems.push(match[1]);
    } else {
      flushList();
      paragraphLines.push(line);
    }
  }
  flushParagraph();
  flushList();

  return <>{nodes}</>;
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