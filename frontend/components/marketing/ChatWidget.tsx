'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { resolveLinkHref, resolvePageHref } from '@/lib/chatLinks';
import { createWhatsAppLink } from '@/lib/contact';
import { readingPanelEvent } from '@/lib/reading';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type ChatApiResponse = {
  reply?: unknown;
  error?: unknown;
};

function isChatApiResponse(value: unknown): value is ChatApiResponse {
  return typeof value === 'object' && value !== null;
}

function isStoredMessage(value: unknown): value is ChatMessage {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as { role?: unknown; content?: unknown };
  return (
    (candidate.role === 'user' || candidate.role === 'assistant')
    && typeof candidate.content === 'string'
    && candidate.content.trim().length > 0
  );
}

const inlineTokenPattern = /\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^)\s]+\)|https?:\/\/[^\s<>()]+|\/(?:chi-sono|servizi|progetti|contatti|blog|faq|privacy-policy|cookie-policy)\/?|\b(?:Blog\s*(?:\/|&)\s*News|Chi\s+sono|Contatti|Servizi|Progetti|Blog|FAQ|Privacy|Cookie)\b/gi;

const markdownLinkPattern = /^\[([^\]\n]+)\]\(([^)\s]+)\)$/;

const chatStorageKey = 'mtrdesign-chat-conversation';

const readingPrefsKey = 'mtrdesign-reading-prefs';

type ReadingSize = 'normal' | 'large' | 'x-large' | 'xx-large';

type ReadingPrefs = {
  size: ReadingSize;
  bold: boolean;
};

const readingSizes: { value: ReadingSize; percent: string; name: string }[] = [
  { value: 'normal', percent: '100%', name: 'Testo al 100%' },
  { value: 'large', percent: '110%', name: 'Testo al 110%' },
  { value: 'x-large', percent: '120%', name: 'Testo al 120%' },
  { value: 'xx-large', percent: '130%', name: 'Testo al 130%' },
];

const suggestedQuestions = [
  'Quali servizi offri?',
  'Come inizia una collaborazione?',
  'Lavori anche fuori Macerata?',
];

function renderInlineText(text: string, keyPrefix: string, strong = false): ReactNode[] {
  const tokenPattern = new RegExp(inlineTokenPattern.source, 'gi');
  const parts: ReactNode[] = [];
  let cursor = 0;
  let tokenIndex = 0;
  let match = tokenPattern.exec(text);

  while (match) {
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index).replace(/\*\*/g, ''));
    }

    const token = match[0];
    const key = `${keyPrefix}-${tokenIndex}`;

    if (token.startsWith('**')) {
      parts.push(
        <strong key={key}>
          {renderInlineText(token.slice(2, -2), key, true)}
        </strong>,
      );
    } else {
      // Il link markdown viene consumato intero: se il percorso non è una pagina
      // del sito si mostra solo l'etichetta, mai le parentesi o l'URL grezzo.
      const linkMatch = token.startsWith('[') ? token.match(markdownLinkPattern) : null;
      const label = linkMatch ? linkMatch[1] : token;
      const href = linkMatch
        ? resolveLinkHref(linkMatch[2])
        : /^https?:\/\//i.test(token)
          ? resolveLinkHref(token)
          : resolvePageHref(token);

      parts.push(
        href
          ? <Link className="chat-message__link" href={href} key={key}>{strong ? <strong>{label}</strong> : label}</Link>
          : <span key={key}>{label}</span>,
      );
    }

    cursor = match.index + token.length;
    tokenIndex += 1;
    match = tokenPattern.exec(text);
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor).replace(/\*\*/g, ''));
  }

  return parts;
}

function renderMessageContent(content: string): ReactNode[] {
  const blocks: ReactNode[] = [];
  const paragraph: string[] = [];
  const listItems: string[] = [];
  let blockIndex = 0;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(
      <p className="chat-message__paragraph" key={`paragraph-${blockIndex}`}>
        {renderInlineText(paragraph.join(' '), `paragraph-${blockIndex}`)}
      </p>,
    );
    paragraph.length = 0;
    blockIndex += 1;
  };

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push(
      <ul className="chat-message__list" key={`list-${blockIndex}`}>
        {listItems.map((item, index) => (
          <li key={`list-${blockIndex}-${index}`}>
            {renderInlineText(item, `list-${blockIndex}-${index}`)}
          </li>
        ))}
      </ul>,
    );
    listItems.length = 0;
    blockIndex += 1;
  };

  content.replace(/\r\n?/g, '\n').split('\n').forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    const heading = line.match(/^#{1,3}\s+(.+)$/);
    const boldTitle = line.match(/^\*\*([^*]+)\*\*$/);
    if (heading || boldTitle) {
      flushParagraph();
      flushList();
      blocks.push(
        <h3 className="chat-message__title" key={`title-${blockIndex}`}>
          {renderInlineText(heading?.[1] ?? boldTitle?.[1] ?? '', `title-${blockIndex}`)}
        </h3>,
      );
      blockIndex += 1;
      return;
    }

    const bullet = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);
    if (bullet) {
      flushParagraph();
      listItems.push(bullet[1]);
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushParagraph();
  flushList();
  return blocks;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isReadingOpen, setIsReadingOpen] = useState(false);
  const [readingSize, setReadingSize] = useState<ReadingSize>('normal');
  const [boldText, setBoldText] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Ciao! Posso aiutarti a orientarti tra servizi, progetti e modalità di collaborazione.',
    },
  ]);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const readingPrefsLoadedRef = useRef(false);
  const hasUserMessage = messages.some((message) => message.role === 'user');
  const projectNotes = messages
    .filter((message) => message.role === 'user')
    .slice(-4)
    .map((message) => message.content.trim())
    .join('\n')
    .slice(0, 1600);
  const whatsappMessage = projectNotes
    ? `Ciao Teresa, arrivo dalla chat del sito e vorrei parlare di un possibile progetto.\n\nQuello che ho raccontato:\n${projectNotes}`
    : 'Ciao Teresa, arrivo dalla chat del sito e vorrei parlare di un possibile progetto.';

  // Gli attributi sono già applicati dallo script in layout prima del primo
  // paint: qui li aggiorniamo solo dopo aver letto le preferenze salvate.
  useEffect(() => {
    if (!readingPrefsLoadedRef.current) return;
    const root = document.documentElement;
    if (readingSize === 'normal') root.removeAttribute('data-reading-size');
    else root.setAttribute('data-reading-size', readingSize);
    if (boldText) root.setAttribute('data-reading-bold', 'true');
    else root.removeAttribute('data-reading-bold');
  }, [readingSize, boldText]);

  // Le preferenze di lettura valgono per tutto il sito e restano nel browser.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(readingPrefsKey);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (typeof parsed === 'object' && parsed !== null) {
          const prefs = parsed as { size?: unknown; bold?: unknown };
          if (prefs.size === 'normal' || prefs.size === 'large' || prefs.size === 'x-large' || prefs.size === 'xx-large') {
            setReadingSize(prefs.size);
          }
          if (typeof prefs.bold === 'boolean') setBoldText(prefs.bold);
        }
      }
    } catch {
      // Preferenze non leggibili: si resta sui valori di base.
    } finally {
      readingPrefsLoadedRef.current = true;
    }
  }, []);

  // Footer e menu mobile aprono lo stesso pannello del pulsante flottante.
  useEffect(() => {
    const openFromPage = () => {
      setIsReadingOpen(true);
      setIsOpen(false);
    };
    window.addEventListener(readingPanelEvent, openFromPage);
    return () => window.removeEventListener(readingPanelEvent, openFromPage);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
    else if (wasOpenRef.current) toggleRef.current?.focus();
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const messageList = messagesRef.current;
    if (messageList) {
      messageList.scrollTo({ top: messageList.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isSending]);

  // Ripristina la conversazione della scheda corrente: resta nel browser,
  // non viene inviata da nessuna parte e sparisce alla chiusura della scheda.
  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(chatStorageKey);
      if (!stored) return;
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) return;
      const restored = parsed.filter(isStoredMessage).slice(-12);
      if (restored.length) setMessages(restored);
    } catch {
      // Storage non disponibile o contenuto non valido: si riparte dal saluto.
    }
  }, []);

  useEffect(() => {
    if (!hasUserMessage) return;
    try {
      window.sessionStorage.setItem(chatStorageKey, JSON.stringify(messages));
    } catch {
      // Quota piena o storage bloccato: la chat funziona comunque.
    }
  }, [hasUserMessage, messages]);

  function saveReadingPrefs(next: ReadingPrefs) {
    try {
      window.localStorage.setItem(readingPrefsKey, JSON.stringify(next));
    } catch {
      // Storage pieno o bloccato: le preferenze valgono comunque per la sessione.
    }
  }

  function chooseReadingSize(value: ReadingSize) {
    setReadingSize(value);
    saveReadingPrefs({ size: value, bold: boldText });
  }

  function toggleBoldText() {
    const next = !boldText;
    setBoldText(next);
    saveReadingPrefs({ size: readingSize, bold: next });
  }

  function resetReadingPrefs() {
    setReadingSize('normal');
    setBoldText(false);
    saveReadingPrefs({ size: 'normal', bold: false });
  }

  async function sendMessage(rawContent: string) {
    const content = rawContent.trim();
    if (!content || isSending) return;

    const conversation = [...messages, { role: 'user' as const, content }].slice(-12);
    setMessages(conversation);
    setDraft('');
    setError('');
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation }),
      });
      const result: unknown = await response.json();

      if (!isChatApiResponse(result)) {
        throw new Error('Risposta non valida dal servizio chat.');
      }

      if (!response.ok) {
        throw new Error(typeof result.error === 'string' ? result.error : 'Non riesco a rispondere al momento.');
      }

      const reply = result.reply;
      if (typeof reply !== 'string' || !reply.trim()) {
        throw new Error('Non riesco a leggere la risposta. Riprova tra poco.');
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: 'assistant', content: reply },
      ]);
      setAnnouncement(reply);
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : 'Invio non riuscito. Riprova tra poco.');
    } finally {
      setIsSending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className={`chat-widget${isOpen ? ' chat-widget--open' : ''}`}>
      <section
        aria-labelledby="reading-panel-title"
        className="reading-panel"
        hidden={!isReadingOpen}
        id="reading-panel"
        onKeyDown={(event) => {
          if (event.key === 'Escape') setIsReadingOpen(false);
        }}
      >
        <header className="chat-panel__header">
          <div>
            <span className="eyebrow">Accessibilità</span>
            <h2 id="reading-panel-title">Lettura facilitata</h2>
          </div>
          <button
            aria-label="Chiudi le opzioni di lettura"
            className="chat-panel__close"
            onClick={() => setIsReadingOpen(false)}
            type="button"
          >
            ×
          </button>
        </header>
        <div className="reading-panel__body">
          <div className="reading-group">
            <span className="reading-group__label" id="reading-size-label">Dimensione del testo</span>
            <div aria-labelledby="reading-size-label" className="reading-sizes" role="group">
              {readingSizes.map((option) => (
                <button
                  aria-label={option.name}
                  aria-pressed={readingSize === option.value}
                  className="reading-size"
                  key={option.value}
                  onClick={() => chooseReadingSize(option.value)}
                  type="button"
                >
                  <span aria-hidden="true" className="reading-size__sample">A</span>
                  <span aria-hidden="true" className="reading-size__percent">{option.percent}</span>
                </button>
              ))}
            </div>
          </div>
          <button
            aria-checked={boldText}
            className="reading-switch"
            onClick={toggleBoldText}
            role="switch"
            type="button"
          >
            <span aria-hidden="true" className="reading-switch__track">
              <span className="reading-switch__thumb" />
            </span>
            <span className="reading-switch__copy">
              Testi più marcati
              <small>Peso e contrasto maggiori per leggere meglio.</small>
            </span>
          </button>
          <button className="reading-reset" onClick={resetReadingPrefs} type="button">
            Ripristina lettura normale
          </button>
          <p className="reading-panel__note">Le preferenze restano salvate su questo browser.</p>
        </div>
      </section>
      <section
        aria-labelledby="chat-panel-title"
        className="chat-panel"
        hidden={!isOpen}
        id="groq-chat-panel"
        onKeyDown={(event) => {
          if (event.key === 'Escape') setIsOpen(false);
        }}
      >
        <header className="chat-panel__header">
          <div>
            <span className="eyebrow">Assistente virtuale</span>
            <h2 id="chat-panel-title">Parliamone / Contatti</h2>
          </div>
          <button
            aria-label="Chiudi la chat"
            className="chat-panel__close"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            ×
          </button>
        </header>
        {/* Annuncia solo l'ultima risposta, non tutta la conversazione. */}
        <p aria-live="polite" className="visually-hidden" role="status">
          {isSending ? 'Sto preparando una risposta…' : announcement}
        </p>
        <div className="chat-panel__messages" ref={messagesRef}>
          {messages.map((message, index) => (
            <div className={`chat-message chat-message--${message.role}`} key={`${message.role}-${index}`}>
              {renderMessageContent(message.content)}
            </div>
          ))}
          {!hasUserMessage && (
            <div aria-label="Domande suggerite" className="chat-panel__suggestions" role="group">
              {suggestedQuestions.map((question) => (
                <button
                  className="chat-suggestion"
                  disabled={isSending}
                  key={question}
                  onClick={() => {
                    void sendMessage(question);
                  }}
                  type="button"
                >
                  {question}
                </button>
              ))}
            </div>
          )}
          {isSending && <p className="chat-panel__status">Sto preparando una risposta…</p>}
          {error && <p className="chat-panel__error" role="alert">{error}</p>}
        </div>
        <form
          className="chat-panel__form"
          onSubmit={(event) => {
            event.preventDefault();
            void sendMessage(draft);
          }}
        >
          <label className="visually-hidden" htmlFor="chat-message-input">Scrivi un messaggio</label>
          <textarea
            autoComplete="off"
            id="chat-message-input"
            maxLength={1200}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Scrivi la tua domanda…"
            ref={inputRef}
            rows={2}
            value={draft}
          />
          <button className="chat-panel__send" disabled={isSending || !draft.trim()} type="submit">
            {isSending ? 'Invio…' : 'Invia'}
          </button>
        </form>
        <p className="chat-panel__notice">
          Sono un’assistente AI per un primo confronto, non sostituisco Teresa. Non inserire dati personali o sensibili.{' '}
          <a href="/privacy-policy">Privacy</a>
          {' '}· Il passaggio a WhatsApp include i tuoi messaggi: controllali prima di inviarli.
        </p>
        <a
          className="chat-panel__whatsapp"
          href={createWhatsAppLink(whatsappMessage)}
          rel="noopener noreferrer"
          target="_blank"
        >
          Continua su WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </section>
      <div className="chat-widget__tools">
        <button
          aria-controls="reading-panel"
          aria-expanded={isReadingOpen}
          aria-label={isReadingOpen ? 'Chiudi le opzioni di lettura' : 'Apri le opzioni di lettura facilitata'}
          className="chat-widget__toggle chat-widget__toggle--utility"
          onClick={() => {
            setIsReadingOpen((open) => !open);
            setIsOpen(false);
          }}
          type="button"
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="4.2" r="1.9" stroke="currentColor" strokeWidth="1.6" />
            <path d="M4 8.4c2.5.9 5.1 1.4 8 1.4s5.5-.5 8-1.4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
            <path d="M12 9.8v4.2m0 0-3 6.2m3-6.2 3 6.2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </button>
        <button
          aria-controls="groq-chat-panel"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Chiudi la chat' : 'Apri la chat'}
          className="chat-widget__toggle"
          onClick={() => {
            setIsOpen((open) => !open);
            setIsReadingOpen(false);
          }}
          ref={toggleRef}
          type="button"
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <path d="M4.5 5.5h15v11h-8l-5.5 3v-14Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
            <path d="M8 9.5h8M8 13h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
