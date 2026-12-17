"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Loader2, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { AssistantResponse, AssistantSource, ChatMessage } from "@/lib/assistant/types";

type Msg = ChatMessage & { sources?: AssistantSource[] };

/** Sağ altta açılan portfolyo asistanı. NEXT_PUBLIC_ASSISTANT_ENABLED=true iken görünür. */
export function AssistantWidget({ locale, t }: { locale: Locale; t: Dictionary["assistant"] }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || loading) return;
    setError(false);
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content: message }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          locale,
          history: next.slice(-8).map(({ role, content }) => ({ role, content })),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as AssistantResponse;
      setMessages((m) => [...m, { role: "assistant", content: data.answer, sources: data.sources }]);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-foreground pl-4 pr-5 text-sm font-medium text-background shadow-xl shadow-black/20 transition-transform hover:scale-[1.03]"
          >
            <Sparkles className="size-4" aria-hidden />
            {t.open}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t.title}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-x-3 bottom-3 z-50 flex max-h-[min(36rem,85dvh)] flex-col overflow-hidden rounded-3xl border border-border-strong bg-background/95 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[24rem]"
          >
            <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-navy text-white">
                  <Sparkles className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.title}</p>
                  <p className="text-xs text-subtle">{t.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="grid size-8 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-foreground"
              >
                <X className="size-4" aria-hidden />
              </button>
            </header>

            <div ref={logRef} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {messages.length === 0 && (
                <div className="space-y-2">
                  {t.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="block w-full rounded-xl border border-border px-3.5 py-2.5 text-left text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-3.5 py-2 text-sm text-background"
                        : "max-w-[92%] rounded-2xl rounded-bl-md bg-surface-2 px-3.5 py-2.5 text-sm leading-relaxed"
                    }
                  >
                    <p className="whitespace-pre-line">{m.content}</p>
                    {m.sources && m.sources.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-border pt-2">
                        <span className="text-[11px] text-subtle">{t.sources}:</span>
                        {m.sources.map((s) => (
                          <a
                            key={s.anchor + s.title}
                            href={s.anchor}
                            onClick={() => setOpen(false)}
                            className="rounded-md border border-border bg-background px-1.5 py-0.5 text-[11px] text-muted hover:text-foreground"
                          >
                            {s.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <p className="flex items-center gap-2 text-xs text-subtle">
                  <Loader2 className="size-3.5 animate-spin" aria-hidden /> {t.thinking}
                </p>
              )}
              {error && <p className="text-xs text-red-500">{t.error}</p>}
            </div>

            <form onSubmit={onSubmit} className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-2 py-1.5 focus-within:border-border-strong">
                <label htmlFor="assistant-input" className="sr-only">
                  {t.placeholder}
                </label>
                <input
                  id="assistant-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.placeholder}
                  maxLength={500}
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-subtle"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label={t.send}
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background transition-opacity disabled:opacity-30"
                >
                  <ArrowUp className="size-4" aria-hidden />
                </button>
              </div>
              <p className="mt-2 px-2 text-[11px] text-subtle">{t.disclaimer}</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
