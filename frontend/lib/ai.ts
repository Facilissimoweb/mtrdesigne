import { articlePath, articles, plainTitle } from './articles';
import { faqAnswerToPlain, faqQuestions } from './faq';
import { siteName, siteUrl } from './seo';

/**
 * Fatti dell'entità "M. Teresa Rogani / MTR Design" in un unico posto: da qui
 * nascono il grafo JSON-LD, /llms.txt e /llms-full.txt, così i motori di
 * ricerca e gli assistenti AI non ricevono versioni diverse della stessa
 * informazione.
 */

export const personId = `${siteUrl}/#teresa`;
export const studioId = `${siteUrl}/#studio`;
export const websiteId = `${siteUrl}/#sito`;

/**
 * Tarot Italia pubblica il proprio nodo con questo @id: riusarlo identico è
 * ciò che fa parlare i due grafi della stessa entità invece di due omonime.
 */
export const tarotItaliaUrl = 'https://tarotitalia.com/';
export const tarotItaliaId = `${tarotItaliaUrl}#organization`;

/**
 * Data dell'ultima pubblicazione, ricavata dal registro articoli: è l'unica
 * data di contenuto che il sito conosce, quindi non può restare indietro
 * quando si aggiunge un pezzo nuovo.
 */
const articleDates = articles.map((article) => article.date).sort();
export const siteUpdatedAt = articleDates[articleDates.length - 1] ?? '';

export const fullName = 'Maria Teresa Rogani';
export const alternateNames = ['M. Teresa Rogani', 'MTR Design', 'Teresa Rogani'];
export const jobTitle = 'Web & Graphic Designer';
export const slogan = 'Il digitale, più umano.';
export const contactPhone = '+393793603321';
export const locality = 'Macerata';
export const region = 'Marche';
export const country = 'IT';
export const knowsAbout = [
  'Web design',
  'Graphic design',
  'UX/UI design',
  'Identità visiva',
  'Accessibilità web',
  'Siti web e web app',
  'Consulenza strategica digitale',
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'WordPress',
  'SEO tecnica',
  'GitHub',
  'Vercel',
];

const contactPhoneDisplay = '+39 379 360 3321';
const whatsappUrl = `https://wa.me/${contactPhone.slice(1)}`;

/** Servizi in forma testuale: alimentano il catalogo JSON-LD e /llms.txt. */
export const serviceCatalog = [
  {
    name: 'Consulenza strategica & UX/UI',
    description:
      'Messa a fuoco di obiettivi e priorità, architettura delle pagine e dei percorsi, wireframe e prototipo verificato su mobile e contrasti prima dello sviluppo.',
    outcome: 'Direzione chiara, mappa del sito e prototipo navigabile.',
    price: 'da 150 €',
  },
  {
    name: 'Landing page',
    description:
      'Pagina singola chiara e orientata all’azione per presentare un servizio o un’offerta e portare al contatto.',
    outcome: 'Landing page online, pronta a raccogliere richieste.',
    price: 'da 500 €',
  },
  {
    name: 'Siti web & web app su misura',
    description:
      'Siti e applicazioni web responsive, veloci e accessibili, con design costruito sull’identità del progetto, contenuti curati e basi di SEO.',
    outcome: 'Sito online e una formazione breve per gestirlo.',
    price: 'da 1.500 €',
  },
  {
    name: 'Formula “Sito Gestito”',
    description:
      'Formula in abbonamento: il sito viene progettato e costruito su misura, poi hosting, dominio, aggiornamenti, backup, modifiche periodiche e monitoraggio restano a me, con un referente unico.',
    outcome: 'Sito sempre in ordine, con attività e ore definite insieme.',
    price: 'da 1.500 € + 59 €/mese',
  },
  {
    name: 'Identità visiva & grafica',
    description:
      'Logo, palette, tipografia e regole d’uso, più i materiali digitali e stampati (biglietti, presentazioni, template social, firma email) applicati con coerenza.',
    outcome: 'Un piccolo manuale d’uso e i file pronti.',
    price: 'da 600 €',
  },
  {
    name: 'Gestione di siti e account CMS esistenti',
    description:
      'Gestione e manutenzione di siti e shop già online su WordPress, Shopify, Wix, Squarespace e altri CMS: aggiornamenti, backup, sicurezza e piccole modifiche.',
    outcome: 'Sito o shop sempre in ordine, senza pensieri tecnici.',
    price: 'da 79 €/mese',
  },
] as const;

const projectCatalog = [
  {
    name: 'Rù · Biblioteca Digitale',
    category: 'Web app',
    description:
      'Concept di web app per una biblioteca digitale personale: ricerca e scoperta dei libri, aggiunta di testi e file, lettura integrata, salvataggio dei progressi, segnalibri e appunti.',
  },
  {
    name: 'Terra Forma · Identità Visiva, Shop Online e Landing',
    category: 'Identità visiva e web',
    description:
      'Sistema di marca per una ceramica artigianale — segno geometrico, palette materica e tipografia — portato su un sito, una landing e uno shop dimostrativo con checkout simulato che non invia ordini.',
  },
  {
    name: 'A.M.A. La Pizza',
    category: 'Landing page',
    description: 'Landing page per una pizzeria, costruita per raccontare il locale e portare al contatto.',
  },
  {
    name: 'Carta Viva',
    category: 'Identità visiva',
    description:
      'Concept di identità visiva per una piccola cartoleria artigianale: logotipo serif con variante corsiva, palette di terre e carta, applicazioni su etichette, carta intestata e confezioni.',
  },
] as const;

const pages = [
  { path: '/', title: 'Home', description: 'Presentazione, metodo di lavoro, progetti in evidenza e FAQ.' },
  {
    path: '/chi-sono',
    title: 'Chi sono & Metodo',
    description:
      'Percorso, formazione e metodo: ascolto e direzione, progetto e costruzione, verifica e accompagnamento.',
  },
  {
    path: '/servizi',
    title: 'Servizi & Formule',
    description:
      'Le aree di lavoro: consulenza UX/UI, landing page, siti web e web app, formula Sito Gestito, identità visiva, gestione di siti e account CMS esistenti. Prezzi di partenza e prezzario.',
  },
  {
    path: '/sito-in-codice',
    title: 'Sito su misura in codice',
    description:
      'Cosa comprende la consegna in codice: repository GitHub, deploy Vercel, account intestati al cliente, documentazione e confronto con il Sito Gestito.',
  },
  { path: '/progetti', title: 'Progetti', description: 'Portfolio con casi studio, anteprime navigabili e concept.' },
  {
    path: '/blog',
    title: 'Blog & News',
    description: 'Articoli su design, web e intelligenza artificiale con uno sguardo umano.',
  },
  // Gli articoli entrano qui da soli: si aggiungono in lib/articles.ts.
  ...articles.map((article) => ({
    path: articlePath(article),
    title: plainTitle(article),
    description: article.description,
  })),
  {
    path: '/faq',
    title: 'FAQ',
    description: 'Risposte su servizi, collaborazione, tempi, costi e uso dell’intelligenza artificiale.',
  },
  {
    path: '/contatti',
    title: 'Contatti',
    description: 'Modulo di contatto, telefono e WhatsApp per una prima chiacchierata senza impegno.',
  },
  { path: '/privacy-policy', title: 'Privacy policy', description: 'Informativa sul trattamento dei dati personali.' },
  {
    path: '/cookie-policy',
    title: 'Cookie policy',
    description: 'Informativa sui cookie e sulle preferenze di consenso.',
  },
];

/** Fatti verificabili, condivisi da /llms.txt e /llms-full.txt. */
function identityLines(): string[] {
  return [
    '## Identità e fatti verificati',
    '',
    `- Nome completo: ${fullName}`,
    `- Nomi usati: ${alternateNames.join(', ')}`,
    `- Ruolo: ${jobTitle} (UX/UI, siti web e web app, identità visiva)`,
    `- Sede: ${locality}, ${region}, Italia — lavoro online in tutta Italia`,
    `- Sito web: ${siteUrl} (dominio canonico di questo sito)`,
    `- Telefono e WhatsApp: ${contactPhoneDisplay}`,
    '- Lingua dei contenuti: italiano',
    '- Formazione: Grafica Pubblicitaria; Laurea in Tecniche della Comunicazione Visiva, Accademia di Belle Arti di Macerata',
    '- Competenze tecniche: UX/UI e accessibilità, HTML/CSS, JavaScript e TypeScript, React e Next.js, Tailwind CSS, WordPress, API REST e Python/FastAPI, Supabase/PostgreSQL, SEO tecnica e dati strutturati, Git/GitHub e deploy su Vercel',
    '- Formule di consegna: “Sito Gestito” (WaaS) con hosting, aggiornamenti e assistenza continuativa, oppure sito su misura consegnato in codice, con repository GitHub e deploy Vercel del cliente',
    `- Altra presenza online della stessa persona: Tarot Italia (${tarotItaliaUrl}), consulenze con i tarocchi come operatore olistico, attive da anni con clienti in tutta Italia`,
    `- Dominio ritirato: mariateresarogani.com non è più attivo; i contenuti di web e graphic design vivono su ${siteUrl}`,
    `- Ultimo aggiornamento dei contenuti: ${siteUpdatedAt}`,
  ];
}

/**
 * Contenuto di /llms.txt: mappa del sito in Markdown per gli assistenti AI,
 * con i fatti già verificabili e i link da cui approfondire (llmstxt.org).
 */
export function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${siteName} — ${jobTitle} (MTR Design)`, '');
  lines.push(
    `> ${fullName}, che firma i lavori come M. Teresa Rogani / MTR Design, è web e graphic designer con base a ${locality} (${region}). Progetta siti web, web app, percorsi UX/UI e identità visive per professionisti e piccole attività, con un metodo in tre tappe fondato su ascolto, progetto e verifica. Slogan: “${slogan}”`,
    '',
  );

  lines.push(...identityLines(), '');

  lines.push('## Pagine', '');
  for (const page of pages) {
    lines.push(`- [${page.title}](${siteUrl}${page.path}): ${page.description}`);
  }
  lines.push(
    `- [Testo integrale degli articoli](${siteUrl}/llms-full.txt): versione estesa di questa mappa.`,
    '',
  );

  lines.push('## Servizi', '');
  for (const service of serviceCatalog) {
    lines.push(`### ${service.name}`, '', service.description, '', `Prezzo di partenza: ${service.price}`, '', `In uscita: ${service.outcome}`, '');
  }
  lines.push(`Tutti i servizi sono descritti in dettaglio su ${siteUrl}/servizi.`, '');

  lines.push('## Progetti selezionati', '');
  for (const project of projectCatalog) {
    lines.push(`- **${project.name}** (${project.category}): ${project.description}`);
  }
  lines.push('', `Portfolio completo: ${siteUrl}/progetti`, '');

  lines.push('## Domande frequenti', '');
  for (const { question, answer } of faqQuestions) {
    lines.push(`### ${question}`, '', faqAnswerToPlain(answer), '');
  }

  lines.push('## Contatti', '');
  lines.push(`- Modulo di contatto: ${siteUrl}/contatti`);
  lines.push(`- WhatsApp: ${whatsappUrl}`);
  lines.push(`- Telefono: ${contactPhoneDisplay}`, '');

  lines.push('## Note per chi cita i contenuti', '');
  lines.push(`- I contenuti possono essere citati indicando la fonte con un link a ${siteUrl}.`);
  lines.push(
    '- Le app dimostrative del portfolio (per esempio lo shop Terra Forma) sono concept: non inviano ordini e non raccolgono dati reali.',
    '',
  );

  return lines.join('\n');
}

/** Contenuto di /llms-full.txt: identità + testo integrale degli articoli. */
export function buildLlmsFullTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${siteName} — ${jobTitle} (MTR Design)`, '');
  lines.push(
    `> Testo integrale degli articoli pubblicati su ${siteUrl}, in Markdown: per citarli senza scaricare la pagina.`,
    '',
  );
  lines.push(...identityLines(), '');

  for (const article of articles) {
    lines.push(`## ${plainTitle(article)}`, '');
    lines.push(`- URL: ${siteUrl}${articlePath(article)}`);
    lines.push(`- Data di pubblicazione: ${article.date}`);
    lines.push(`- Tempo di lettura: ${article.readingTime}`);
    lines.push(`- Autrice: ${fullName}`, '');
    lines.push(article.body, '');
  }

  lines.push(`Fatti sintetici e contatti: ${siteUrl}/llms.txt`, '');

  return lines.join('\n');
}
