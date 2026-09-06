"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CornerDownLeft } from "lucide-react";
import { suggestedChips } from "@/data/content";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

type Status = "idle" | "thinking" | "streaming" | "done";
type AgentMode = "groq" | "scripted" | null;

export const ASK_FOCUS_EVENT = "ask-terminal:focus";

export function AskTerminal() {
  const [value, setValue] = React.useState("");
  const [answer, setAnswer] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [activeQ, setActiveQ] = React.useState<string>("");
  const [focused, setFocused] = React.useState(false);
  const [mode, setMode] = React.useState<AgentMode>(null);
  const [latency, setLatency] = React.useState<number | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const abortRef = React.useRef<AbortController | null>(null);

  React.useEffect(() => {
    const onFocus = () => {
      inputRef.current?.focus();
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener(ASK_FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(ASK_FOCUS_EVENT, onFocus);
  }, []);

  const ask = React.useCallback(
    async (question: string) => {
      const q = question.trim();
      if (!q || status === "thinking" || status === "streaming") return;

      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;

      setActiveQ(q);
      setValue("");
      setAnswer("");
      setLatency(null);
      setStatus("thinking");
      const t0 = performance.now();

      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q }),
          signal: ctrl.signal,
        });

        if (!res.body) throw new Error("no stream");
        const modeHeader = res.headers.get("X-Agent-Mode");
        setMode(modeHeader === "groq" ? "groq" : "scripted");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let first = true;

        while (true) {
          const { done, value: chunk } = await reader.read();
          if (done) break;
          if (first) {
            setLatency(Math.round(performance.now() - t0));
            setStatus("streaming");
            first = false;
          }
          setAnswer((prev) => prev + decoder.decode(chunk, { stream: true }));
        }
        setStatus("done");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setMode(null);
        setAnswer(
          "The agent is unreachable right now. Try again in a moment, or email sheshubdm@gmail.com directly."
        );
        setStatus("done");
      }
    },
    [status]
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ask(value);
  };

  const busy = status === "thinking" || status === "streaming";

  return (
    <div className="w-full max-w-[620px]">
      {/* Terminal panel */}
      <motion.div
        animate={
          focused
            ? { boxShadow: "0 0 0 1px rgba(180,80,31,0.35), 0 4px 24px rgba(74,48,26,0.13)" }
            : { boxShadow: "0 0 0 1px transparent, 0 0 0 rgba(74,48,26,0)" }
        }
        transition={{ duration: 0.2 }}
        className="panel-fill crosshair overflow-hidden rounded-[8px] border border-border"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <span className="section-label" style={{ fontSize: "10px" }}>
            Live Agent
          </span>
          <span className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider">
            {mode === "groq" && <span className="text-text-subtle">llama-3.3-70b</span>}
            {mode === "scripted" && <span className="text-text-subtle">scripted mode</span>}
            <span className="flex items-center gap-1.5 normal-case text-live">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="live-ping absolute inline-flex h-full w-full" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
              </span>
              online
            </span>
          </span>
        </div>

        {/* Body */}
        <div className="px-4 py-4 font-mono text-[13px] leading-relaxed">
          <div className="min-h-[72px]" aria-live="polite" aria-busy={busy}>
            {activeQ && (
              <p className="mb-2.5 text-text-dim">
                <span className="text-accent">›</span> {activeQ}
              </p>
            )}

            {status === "thinking" && (
              <span className="amber-pulse text-accent">thinking…</span>
            )}

            {(status === "streaming" || status === "done") && (
              <p className="whitespace-pre-wrap text-[13.5px] text-text">
                {answer}
                {status === "streaming" && (
                  <span className="cursor-blink text-accent">▋</span>
                )}
              </p>
            )}

            {status === "idle" && (
              <p className="text-[13px] text-text-dim">
                Ask me anything about Sheshakanth — his projects, his stack, why
                you should hire him. I&apos;m a small RAG-lite agent he built into
                this page.
              </p>
            )}
          </div>

          {/* Prompt line */}
          <form
            onSubmit={onSubmit}
            className="mt-3 flex items-center gap-2 border-t border-border pt-3"
          >
            <label htmlFor="ask-input" className="shrink-0 select-none text-accent">
              $
            </label>
            <input
              id="ask-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              disabled={busy}
              autoComplete="off"
              spellCheck={false}
              placeholder={busy ? "" : "what's his best project?"}
              className="min-w-0 flex-1 bg-transparent text-[13px] text-text caret-accent placeholder:text-text-subtle focus:outline-none"
              aria-label="Ask the agent a question about Sheshakanth"
            />
            {status === "done" && latency !== null && (
              <span className="tnum hidden shrink-0 font-mono text-[10px] text-text-subtle sm:inline">
                {latency}ms
              </span>
            )}
            <motion.button
              type="submit"
              disabled={busy || !value.trim()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.12 }}
              className="shrink-0 rounded-[5px] border border-border p-1 text-text-dim transition-colors hover:border-accent hover:text-accent disabled:opacity-30"
              aria-label="Send question"
            >
              <CornerDownLeft size={13} />
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Suggestion chips */}
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestedChips.map((chip, i) => (
          <motion.button
            key={chip}
            type="button"
            onClick={() => ask(chip)}
            disabled={busy}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.07, duration: 0.45, ease: EASE }}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className={cn(
              "rounded-[5px] border border-border bg-surface px-2.5 py-1 font-mono text-[11px] tracking-wide text-text-dim",
              "transition-colors duration-150 hover:border-accent/40 hover:text-text disabled:opacity-40"
            )}
          >
            {chip}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
