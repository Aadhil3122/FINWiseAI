"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Bot, Send, X } from "lucide-react";

type Message = { id: number; role: "user" | "assistant"; text: string };

// UI ONLY. No AI model is connected yet (the LLM / RAG service is a later step),
// so every reply is this fixed placeholder message.
const PLACEHOLDER_REPLY =
  "The AI model is not connected yet. After the LLM/RAG service is built, I will answer questions about your spending here.";

const WELCOME: Message = {
  id: 1,
  role: "assistant",
  text: "Hi! I am the FinWise assistant. This is a prototype panel, so AI answers are not connected yet.",
};

const SUGGESTIONS = [
  "Where did I spend the most this month?",
  "Which subscriptions should I review?",
  "Predict my expenses for next month",
];

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Focus the input whenever the panel opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  function send(raw: string) {
    const text = raw.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, role: "user", text },
      { id: prev.length + 2, role: "assistant", text: PLACEHOLDER_REPLY },
    ]);
    setDraft("");
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    send(draft);
  }

  // Enter sends, Shift+Enter adds a new line.
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(draft);
    }
  }

  return (
    // Docked under the topbar (60px on mobile, 72px on desktop) so the topbar stays usable.
    <aside
      aria-label="AI assistant"
      className={`fixed bottom-0 right-0 top-[60px] z-30 w-full flex-col border-l border-[var(--fw-line)] bg-[var(--fw-surface)] text-[var(--fw-ink)] min-[851px]:top-[72px] min-[851px]:w-[380px] ${
        open ? "flex" : "hidden"
      }`}
    >
      <div className="flex items-center gap-2 border-b border-[var(--fw-line)] px-4 py-3">
        <Bot size={18} className="text-[var(--fw-accent)]" aria-hidden="true" />
        <b className="text-[14px]">AI assistant</b>
        <span className="rounded-[5px] bg-[var(--fw-soft)] px-1.5 py-[3px] text-[9px] font-bold tracking-wide text-[var(--fw-muted)]">
          PROTOTYPE
        </span>
        <span className="flex-1" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close AI assistant"
          className="grid h-8 w-8 place-items-center rounded-lg text-[var(--fw-muted)] hover:bg-[var(--fw-soft)]"
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>

      <div role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px]">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-3 py-2 leading-[1.5] ${
              m.role === "user"
                ? "ml-auto bg-[var(--fw-accent)] text-[var(--fw-on-accent)]"
                : "bg-[var(--fw-soft)]"
            }`}
          >
            {m.text}
          </div>
        ))}

        {messages.length === 1 && (
          <div className="grid gap-2 pt-1">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-[10px] border border-[var(--fw-line)] px-3 py-2 text-left text-[12px] text-[var(--fw-muted)] transition-colors hover:border-[var(--fw-accent)] hover:text-[var(--fw-accent)]"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-[var(--fw-line)] p-3">
        <textarea
          ref={inputRef}
          rows={1}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Message"
          placeholder="Ask about your spending..."
          className="max-h-28 min-h-[38px] min-w-0 flex-1 resize-none rounded-[10px] border border-[var(--fw-line)] bg-transparent px-3 py-[9px] text-[13px] outline-none focus:border-[var(--fw-accent)]"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim()}
          className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[var(--fw-accent)] text-[var(--fw-on-accent)] disabled:opacity-40"
        >
          <Send size={16} aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}