import RichText from './RichText';

/**
 * Rende il corpo Markdown di un articolo del registro: titoletti (##), elenchi
 * puntati e paragrafi, con il primo paragrafo in evidenza. È il sottoinsieme
 * usato dagli articoli, non un parser Markdown generico.
 */
export default function ArticleBody({ markdown }: { markdown: string }) {
  const blocks = markdown
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  const leadIndex = blocks.findIndex((block) => !block.startsWith('## ') && !block.startsWith('- '));

  return (
    <div className="blog-article__body" data-reveal>
      {blocks.map((block, index) => {
        const key = `blocco-${index}`;

        if (block.startsWith('## ')) {
          return (
            <h2 key={key}>
              <RichText text={block.slice(3)} />
            </h2>
          );
        }

        if (block.startsWith('- ')) {
          const items = block.split('\n').map((line) => line.replace(/^-\s+/, ''));
          return (
            <ul key={key}>
              {items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p className={index === leadIndex ? 'blog-article__lead' : undefined} key={key}>
            <RichText text={block} />
          </p>
        );
      })}
    </div>
  );
}
