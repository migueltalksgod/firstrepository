"use client";

import { useState, type Ref } from "react";
import { PRICE } from "@/lib/config";

const INCLUDED = [
  "Unlimited hook generations",
  "Full scripts, timed from hook to loop",
  "Cut and B-roll suggestions",
  "A library for your best scripts",
];

export function Paywall({ ref }: { ref: Ref<HTMLDialogElement> }) {
  const [clicked, setClicked] = useState(false);

  return (
    <dialog
      ref={ref}
      aria-labelledby="paywall-title"
      onClose={() => setClicked(false)}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto mb-0 w-full max-w-none rounded-t-2xl border border-line bg-panel text-ink sm:mb-auto sm:max-w-md sm:rounded-2xl"
    >
      <div className="p-6 pb-8">
        <h2 id="paywall-title" className="display text-3xl">Unlock the full script</h2>
        <p className="mt-2 text-dim">Go from one good line to a video that holds people to the end.</p>
        <ul className="mt-5 space-y-2.5">
          {INCLUDED.map((item) => (
            <li key={item} className="flex gap-3">
              <svg viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-cue" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="m4 10.5 4 4 8-9" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <span className="display text-4xl">{PRICE}</span>
          <span className="text-dim"> / month. Cancel anytime.</span>
        </p>
        {/* Next step: start a Stripe Checkout session here. */}
        <button
          onClick={() => setClicked(true)}
          disabled={clicked}
          className="mt-4 h-12 w-full rounded-lg bg-cue font-semibold text-ground hover:brightness-110 disabled:bg-raised disabled:text-dim"
        >
          {clicked ? "Checkout opens soon" : "Subscribe"}
        </button>
        <p role="status" className={clicked ? "mt-3 text-sm text-dim" : "sr-only"}>
          {clicked && "Memberships aren't open yet. You haven't been charged."}
        </p>
        <form method="dialog">
          <button className="mt-2 h-11 w-full text-dim hover:text-ink">Not now</button>
        </form>
      </div>
    </dialog>
  );
}
