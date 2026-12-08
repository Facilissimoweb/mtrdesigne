export const faqQuestions = [
  {
    question: 'A chi si rivolgono i servizi?',
    group: 'Servizi & Formule',
    answer:
      'Accompagno **professioniste, piccole attività e realtà** che vogliono presentarsi online con:\n- **chiarezza** nei contenuti e nei percorsi;\n- un’**identità visiva coerente** su tutti i touchpoint.',
  },
  {
    question: 'Di quali servizi ti occupi?',
    group: 'Servizi & Formule',
    answer:
      'Mi occupo di:\n- **Consulenza strategica e UX/UI** — obiettivi, architettura, wireframe;\n- **Landing page** — una pagina chiara e orientata all’azione;\n- **Siti web e web app su misura** — responsive, veloci, accessibili;\n- **Formula Sito Gestito** — abbonamento con hosting, aggiornamenti e assistenza;\n- **Identità visiva e grafica** — logo, palette, tipografia, materiali;\n- **Gestione di siti e account CMS esistenti** — WordPress, Shopify, Wix, Squarespace e altri.',
  },
  {
    question: 'Che differenza c’è tra Sito Gestito e sito consegnato in codice?',
    group: 'Servizi & Formule',
    answer:
      '- **Sito Gestito** — formula in abbonamento: hosting, dominio, aggiornamenti, backup, modifiche periodiche e monitoraggio restano a me, con un referente unico.\n- **Sito consegnato in codice** — diventa tuo: repository GitHub con codice e cronologia e deploy sul tuo account Vercel, senza vincoli di piattaforma; lo gestisci tu o chi preferisci.\n\nIn entrambi i casi il progetto nasce **su misura**: cambia solo **chi si occupa della parte tecnica dopo la consegna**.',
  },
  {
    question: 'Come usi l’intelligenza artificiale nei tuoi progetti?',
    group: 'Tecnologia & AI',
    answer:
      'La uso in modo **intelligente e trasparente**:\n- mi aiuta a **esplorare alternative** e sbrigare attività ripetitive;\n- tiene sotto controllo **coerenza e dettagli**;\n- mi lascia più tempo per **ascolto, direzione e cura** del progetto.\n\nLe scelte, la sensibilità visiva e la relazione restano mie: gli strumenti **affiancano**, non sostituiscono. Ogni contenuto generato viene **rivisto, corretto e verificato** prima della consegna.',
  },
  {
    question: 'Come inizia una collaborazione?',
    group: 'Metodo & Collaborazione',
    answer:
      'Si parte da una **conversazione senza impegno** per mettere a fuoco obiettivi, persone e priorità. Da lì definiamo insieme la direzione e i prossimi passi.',
  },
  {
    question: 'Lavori anche con clienti fuori da Macerata?',
    group: 'Metodo & Collaborazione',
    answer:
      '**Sì.** La base è a Macerata, ma il lavoro online è disponibile **in tutta Italia**.',
  },
  {
    question: 'Quanto costa e quanto tempo serve?',
    group: 'Prezzi & Tempi',
    answer:
      'Ogni servizio ha un **prezzo di partenza** indicato sul sito (pagina Servizi, sezione Prezzi):\n- Consulenza strategica & UX/UI — **da 150 €**\n- Landing page — **da 500 €**\n- Siti web e web app su misura — **da 1.500 €**\n- Formula Sito Gestito — **da 1.500 € + 59 €/mese**\n- Identità visiva — **da 600 €**\n- Gestione di siti e account CMS esistenti — **da 79 €/mese**\n\nCosti e tempi finali dipendono da obiettivi, contenuti e complessità e vengono definiti insieme dopo aver chiarito le esigenze.',
  },
  {
    question: 'Cosa comprende il prezzo di partenza?',
    group: 'Prezzi & Tempi',
    answer:
      'È il prezzo della **versione più semplice** di quel servizio. Dopo la prima chiacchierata ricevi un **preventivo scritto** con cosa è incluso, cosa resta fuori e il totale, prima di decidere. **Non ci sono costi nascosti**.',
  },
  {
    question: 'Posso pagare a rate?',
    group: 'Prezzi & Tempi',
    answer:
      '**Sì**, il totale può essere diviso in rate: numero e scadenze li fissiamo insieme nel **preventivo scritto**, in base alle tue esigenze.',
  },
  {
    question: 'Ho un budget di circa 500 €: cosa posso fare?',
    group: 'Prezzi & Tempi',
    answer:
      'Puoi partire da una **landing page**: una pagina con un obiettivo preciso, per presentare un servizio e raccogliere richieste. Quando l’attività cresce, si possono **aggiungere pagine e funzioni**.',
  },
  {
    question: 'Quanto tempo ci vuole per un progetto?',
    group: 'Prezzi & Tempi',
    answer:
      'Dipende dalla tipologia e dalla complessità:\n- **pochi giorni** per una landing page;\n- **fino a un paio di mesi** per un sito o una web app più articolati.\n\nLe tempistiche vengono concordate nel preventivo.',
  },
  {
    question: 'Le app dimostrative inviano ordini o dati?',
    group: 'App dimostrative',
    answer:
      '**No.** Lo shop Terra Forma mostra un **checkout simulato** e non invia ordini o dati a un server. **Non inserire informazioni personali reali** nelle app dimostrative.',
  },
] as const;

export const faqGroupOrder = [
  'Servizi & Formule',
  'Prezzi & Tempi',
  'Metodo & Collaborazione',
  'Tecnologia & AI',
  'App dimostrative',
] as const;

export const faqGroups = faqGroupOrder.map((title) => ({
  title,
  questions: faqQuestions.filter((q) => q.group === title),
}));

/** Rimuove la marcatura Markdown (**grassetto**) per usi in testo semplice (JSON-LD, llms.txt, chat). */
export function faqAnswerToPlain(answer: string): string {
  return answer.replace(/\*\*(.+?)\*\*/g, '$1');
}