'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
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
            <p className={`chat-message chat-message--${message.role}`} key={`${message.role}-${index}`}>
              {message.content}
            </p>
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
