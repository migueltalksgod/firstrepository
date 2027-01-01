"use client";

import { useState } from "react";
import type { Hook } from "@/lib/types";

/** Typical pace of a fast talking-head video. */
const WORDS_PER_SECOND = 3.3;

export function HookCard({ hook }: { hook: Hook }) {
  const [copied, setCopied] = useState(false);
  const seconds = hook.text.trim().split(/\s+/).length / WORDS_PER_SECOND;

  async function copy() {
    try {
      await navigator.clipboard.writeText(hook.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked in in-app browsers; the text is selectable.
    }
  }

  return (
    <article className="rounded-2xl border border-line bg-panel p-5">
      <div className="flex items-start justify-between gap-4">
        <p className="display text-2xl leading-tight">{hook.text}</p>
        <p className="shrink-0 text-right">
          <span className="display block text-3xl leading-none text-cue tabular-nums">{hook.score}</span>
          <span className="text-xs text-dim">Hook Score</span>
        </p>
      </div>

      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden>
        <div className="h-full rounded-full bg-cue" style={{ width: `${Math.min(100, (seconds / 3) * 100)}%` }} />
      </div>
      <p className="mt-1.5 text-sm text-dim tabular-nums">About {seconds.toFixed(1)}s to say out loud</p>

      <h3 className="mt-4 font-semibold">{hook.pattern}</h3>
      <p className="mt-1 text-dim">{hook.why}</p>

      <button onClick={copy} className="mt-4 h-11 rounded-lg bg-raised px-4 text-[0.9375rem] font-medium hover:bg-line">
        {copied ? "Copied" : "Copy hook"}
      </button>
    </article>
  );
}
