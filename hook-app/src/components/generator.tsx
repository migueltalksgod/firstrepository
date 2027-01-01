"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FREE_LIMIT, MAX_IDEA_LENGTH } from "@/lib/config";
import { STYLES, TOPICS, type StyleId, type TopicId } from "@/lib/topics";
import type { Hook, HooksError, HooksResponse } from "@/lib/types";
import { HookCard } from "./hook-card";

const STORAGE_KEY = "free_remaining";

export function Generator({ onLocked }: { onLocked: () => void }) {
  const [idea, setIdea] = useState("");
  const [topic, setTopic] = useState<TopicId>("money");
  const [style, setStyle] = useState<StyleId>("curiosity");
  const [hooks, setHooks] = useState<Hook[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState(FREE_LIMIT);
  const results = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) setRemaining(Number(saved) || 0);
    } catch {
      // Storage can be blocked in in-app browsers; the server still counts.
    }
  }, []);

  useEffect(() => {
    if (hooks.length) results.current?.scrollIntoView({ block: "start" });
  }, [hooks]);

  function saveRemaining(value: number) {
    setRemaining(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {}
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (loading) return;
    if (remaining <= 0) return onLocked();

    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/hooks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, topic, style }),
      });
      if (response.ok) {
        const data: HooksResponse = await response.json();
        setHooks(data.hooks);
        saveRemaining(data.remaining);
      } else {
        const data: HooksError = await response.json();
        if (data.error === "limit") {
          saveRemaining(0);
          onLocked();
        } else {
          setError(data.message);
        }
      }
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} className="rounded-2xl border border-line bg-panel p-4 sm:p-5">
        <label htmlFor="idea" className="sr-only">Your video idea or opening line</label>
        <textarea
          id="idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Paste your boring video idea or weak opening line..."
          required
          minLength={3}
          maxLength={MAX_IDEA_LENGTH}
          rows={3}
          className="w-full resize-none rounded-lg bg-raised p-3.5 text-base placeholder:text-dim"
        />

        <label htmlFor="topic" className="mt-4 block text-sm text-dim">Topic</label>
        <div className="relative mt-1.5">
          <select
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value as TopicId)}
            className="h-12 w-full appearance-none rounded-lg bg-raised px-3.5 pr-10 text-base"
          >
            {TOPICS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <svg viewBox="0 0 20 20" className="pointer-events-none absolute top-3.5 right-3 size-5 text-dim" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <path d="m5 8 5 5 5-5" />
          </svg>
        </div>

        <fieldset className="mt-4">
          <legend className="text-sm text-dim">Style</legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <label
                key={s.id}
                className="flex h-11 cursor-pointer items-center rounded-lg border border-line px-3.5 text-[0.9375rem] text-dim has-checked:border-cue has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cue"
              >
                <input
                  type="radio"
                  name="style"
                  value={s.id}
                  checked={style === s.id}
                  onChange={() => setStyle(s.id)}
                  className="sr-only"
                />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          disabled={loading}
          className="mt-5 h-13 w-full rounded-lg bg-cue text-lg font-semibold text-ground hover:brightness-110 disabled:opacity-70"
        >
          {loading ? "Writing your hooks…" : "Generate Viral Hooks"}
        </button>

        {loading && (
          <div className="relative mt-4 h-1 rounded-full bg-line" aria-hidden>
            <div className="playhead absolute -top-1 h-3 w-0.5 bg-cue" />
          </div>
        )}
        <p role="alert" className={error ? "mt-3 text-[#ff9d8a]" : "sr-only"}>{error}</p>
        <p className="mt-3 text-center text-sm text-dim">
          {remaining > 0
            ? `${remaining} free ${remaining === 1 ? "try" : "tries"} left. No account needed.`
            : "You've used your free tries."}
        </p>
      </form>

      <div ref={results} aria-live="polite" className="scroll-mt-4">
        {hooks.length > 0 && (
          <div className="pt-8">
            <h2 className="display text-2xl">Your 3 hooks</h2>
            <div className="mt-4 space-y-3">
              {hooks.map((hook) => <HookCard key={hook.text} hook={hook} />)}
            </div>
            <button
              onClick={onLocked}
              className="mt-4 min-h-13 w-full rounded-lg border border-cue px-4 py-3 font-semibold text-cue hover:bg-cue hover:text-ground"
            >
              Unlock Full Script &amp; Retention Structure
            </button>
          </div>
        )}
      </div>
    </>
  );
}
