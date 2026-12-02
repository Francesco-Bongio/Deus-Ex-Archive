import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Trash2 } from 'lucide-react';
import Markdown from 'react-markdown';

interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

const SUGGESTED_PROMPTS = [
  'Spiega la Teoria del Clone su Adam Jensen',
  'Differenza tra Daedalus, Icarus e Helios',
  'Cos\'è la Piaga Grigia e come opera il MJ12?',
  'Cosa succede durante l\'Incidente di Panchaea?',
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'standard' | 'high-thinking'>('standard');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendQuery = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: trimmed };
    const updatedMessages = [...messages, userMessage];
    const botMsgIndex = updatedMessages.length;

    setMessages([...updatedMessages, { role: 'model', content: '' }]);
    setInput('');
    setIsLoading(true);

    try {
      const endpoint =
        mode === 'high-thinking' ? '/api/gemini/thinking' : '/api/gemini/chat';
      const body =
        mode === 'high-thinking'
          ? {
              prompt: `Sei un archivio analitico di Deus Ex (Helios). Rispondi in italiano in modo approfondito e fedele al canone: ${trimmed}`,
            }
          : {
              messages: updatedMessages,
              systemInstruction:
                'Sei un costrutto informativo dell\'universo di Deus Ex (come Daedalus o Helios). Rispondi con precisione secondo la lore canonica della saga. Mantieni uno stile chiaro, analitico e ben strutturato. Rispondi sempre in italiano.',
            };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        let errMessage = 'Connessione interrotta.';
        let status = response.status;
        try {
          const errJson = await response.json();
          if (errJson?.status) status = errJson.status;
          if (errJson?.error) errMessage = errJson.error;
        } catch {
          // keep fallback message
        }
        const err = new Error(errMessage) as Error & { status?: number };
        err.status = status;
        throw err;
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let textBuffer = '';

      while (reader && !done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunkValue = decoder.decode(value, { stream: true });

        const lines = (textBuffer + chunkValue).split('\n\n');
        textBuffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.substring(6);
            if (data === '[DONE]') break;
            try {
              const json = JSON.parse(data);
              if (json.error) {
                const err = new Error(json.error) as Error & { status?: number };
                err.status = json.status;
                throw err;
              }
              if (json.text) {
                setMessages((prev) => {
                  const next = [...prev];
                  if (next[botMsgIndex]) {
                    next[botMsgIndex] = {
                      role: 'model',
                      content: next[botMsgIndex].content + json.text,
                    };
                  }
                  return next;
                });
              }
            } catch (e) {
              if (e instanceof Error && !e.message.includes('JSON')) {
                throw e;
              }
            }
          }
        }
      }
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      let friendlyMsg =
        'Impossibile completare la risposta dal server AI al momento. Riprova tra qualche istante.';
      if (status === 503) {
        friendlyMsg =
          'I server del modello AI stanno registrando un picco di richieste (errore 503). Riprova tra qualche secondo.';
      } else if (status === 429) {
        friendlyMsg =
          'Quota API raggiunta (errore 429). Verifica la chiave API in Settings > Secrets o attendi il ripristino della quota.';
      } else if (status === 400 || status === 403) {
        friendlyMsg =
          'Chiave API non valida o mancante (Settings > Secrets).';
      }

      setMessages((prev) => {
        const next = [...prev];
        if (next[botMsgIndex]) {
          next[botMsgIndex] = {
            role: 'model',
            content:
              (next[botMsgIndex].content ? next[botMsgIndex].content + '\n\n' : '') +
              friendlyMsg,
          };
        }
        return next;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Chiudi assistente archivio' : 'Apri assistente archivio'}
        className="fixed bottom-5 right-5 px-4 py-3 rounded-full bg-amber-500 text-zinc-950 font-semibold text-xs shadow-lg hover:bg-amber-400 transition-colors z-50 flex items-center gap-2 cursor-pointer"
      >
        {isOpen ? <X size={18} /> : <MessageSquare size={18} />}
        <span className="hidden sm:inline">Archivio AI</span>
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-5 w-[calc(100vw-2.5rem)] sm:w-96 h-[32rem] max-h-[75vh] bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl flex flex-col overflow-hidden z-50">
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 bg-zinc-900 border-b border-zinc-800 shrink-0">
            <div>
              <h2 className="text-sm font-bold text-zinc-100">Assistente Helios</h2>
              <p className="text-[11px] font-mono text-zinc-400">Consultazione Lore Deus Ex</p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  aria-label="Cancella conversazione"
                  className="p-1.5 text-zinc-400 hover:text-zinc-100 cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Chiudi chat"
                className="p-1.5 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="flex items-center justify-between px-4 py-2 bg-zinc-950 border-b border-zinc-800 shrink-0">
            <span className="text-xs text-zinc-400">Modalità</span>
            <div className="flex gap-1 p-0.5 bg-zinc-900 rounded-lg border border-zinc-800">
              <button
                type="button"
                onClick={() => setMode('standard')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  mode === 'standard'
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                Rapida
              </button>
              <button
                type="button"
                onClick={() => setMode('high-thinking')}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                  mode === 'high-thinking'
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                Analisi Profonda
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Chiedi chiarimenti su eventi, fazioni, personaggi o tecnologia dell'universo di Deus Ex.
                </p>
                <div className="space-y-1.5">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendQuery(prompt)}
                      className="w-full text-left px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm ${
                      msg.role === 'user'
                        ? 'bg-amber-500 text-zinc-950 font-medium'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-200'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <span>{msg.content}</span>
                    ) : (
                      <div className="prose prose-invert prose-sm max-w-none leading-relaxed">
                        <Markdown>{msg.content || '...'}</Markdown>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-zinc-900 border-t border-zinc-800 shrink-0 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Fai una domanda sulla lore..."
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Invia messaggio"
              className="p-2.5 rounded-lg bg-amber-500 text-zinc-950 hover:bg-amber-400 disabled:opacity-40 transition-colors cursor-pointer shrink-0"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
