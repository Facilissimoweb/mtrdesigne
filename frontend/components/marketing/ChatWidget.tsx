'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createWhatsAppLink } from '@/lib/contact';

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

const inlineTokenPattern = /\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)\s]+\)|\/(?:chi-sono|servizi|progetti|contatti|blog|faq|privacy-policy|cookie-policy)\/?|\b(?:Blog\s*(?:\/|&)\s*News|Chi\s+sono|Contatti|Servizi|Progetti|Blog|FAQ|Privacy|Cookie)\b/gi;

const pageRoutes: Record<string, string> = {
  'chi sono': '/chi-sono',
  servizi: '/servizi',
  progetti: '/progetti',
  contatti: '/contatti',
  blog: '/blog',
  'blog / news': '/blog',
  'blog & news': '/blog',
  faq: '/faq',
  privacy: '/privacy-policy',
  cookie: '/cookie-policy',
  '/chi-sono': '/chi-sono',
  '/servizi': '/servizi',
  '/progetti': '/progetti',
  '/contatti': '/contatti',
  '/blog': '/blog',
  '/faq': '/faq',
  '/privacy-policy': '/privacy-policy',
  '/cookie-policy': '/cookie-policy',
};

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
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\((\/[^)\s]+)\)$/);
      if (linkMatch) {
        const href = pageRoutes[linkMatch[2].replace(/\/$/, '').toLowerCase()];
        parts.push(
          href
            ? <Link className="chat-message__link" href={href} key={key}>{linkMatch[1]}</Link>
            : <span key={key}>{linkMatch[1]}</span>,
        );
      }
    } else {
      const href = pageRoutes[token.replace(/\/$/, '').toLowerCase()];
      parts.push(
        href
          ? <Link className="chat-message__link" href={href} key={key}>{strong ? <strong>{token}</strong> : token}</Link>
          : <span key={key}>{token}</span>,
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
  const [isSending, setIsSending] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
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
  const projectNotes = messages
    .filter((message) => message.role === 'user')
    .slice(-4)
    .map((message) => message.content.trim())
    .join('\n')
    .slice(0, 1600);
  const whatsappMessage = projectNotes
    ? `Ciao Teresa, arrivo dalla chat del sito e vorrei parlare di un possibile progetto.\n\nQuello che ho raccontato:\n${projectNotes}`
    : 'Ciao Teresa, arrivo dalla chat del sito e vorrei parlare di un possibile progetto.';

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

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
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
        <div aria-live="polite" className="chat-panel__messages" ref={messagesRef}>
          {messages.map((message, index) => (
            <div className={`chat-message chat-message--${message.role}`} key={`${message.role}-${index}`}>
              {renderMessageContent(message.content)}
            </div>
          ))}
          {isSending && <p className="chat-panel__status">Sto preparando una risposta…</p>}
          {error && <p className="chat-panel__error" role="alert">{error}</p>}
        </div>
        <form className="chat-panel__form" onSubmit={sendMessage}>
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
      <button
        aria-controls="groq-chat-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Chiudi la chat' : 'Apri la chat'}
        className="chat-widget__toggle"
        onClick={() => setIsOpen((open) => !open)}
        ref={toggleRef}
        type="button"
      >
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          <path d="M4.5 5.5h15v11h-8l-5.5 3v-14Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
          <path d="M8 9.5h8M8 13h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
        </svg>
        <span>{isOpen ? 'Chiudi chat' : 'Parliamone'}</span>
      </button>
    </div>
  );
}
