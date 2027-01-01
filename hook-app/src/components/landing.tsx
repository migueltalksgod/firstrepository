"use client";

import { useRef } from "react";
import { APP_NAME, PRICE } from "@/lib/config";
import { Generator } from "./generator";
import { Paywall } from "./paywall";

const BEATS = [
  { time: "0–3s", name: "Hook", detail: "The opening line that earns the next ten seconds.", grow: 3 },
  { time: "3–15s", name: "Pattern break", detail: "A turn in the story or the visuals, right where people start to leave.", grow: 12 },
  { time: "15–45s", name: "Development", detail: "The payoff, built in short beats with a cut suggested for each one.", grow: 30 },
  { time: "End", name: "Loop or CTA", detail: "A last line that leads back to the first one, or asks for the follow.", grow: 5 },
];

const buttonClass = "h-12 rounded-lg bg-cue px-5 font-semibold text-ground hover:brightness-110";

export function Landing() {
  const paywall = useRef<HTMLDialogElement>(null);
  const openPaywall = () => paywall.current?.showModal();

  return (
    <>
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <header className="flex h-16 items-center justify-between">
          <span className="display text-xl">{APP_NAME}</span>
          <a href="#pricing" className="-mr-2 flex h-11 items-center px-2 text-sm text-dim hover:text-ink">
            Pricing
          </a>
        </header>

        <main>
          <section className="pt-5 sm:pt-14">
            <h1 className="display text-[2.5rem] leading-[1.02] sm:text-6xl">
              Win the first <span className="text-cue">3 seconds</span>
            </h1>
            <p className="mt-3 mb-6 max-w-md text-balance text-dim sm:text-lg">
              Turn a flat video idea into three opening lines people stay for.
            </p>
            <Generator onLocked={openPaywall} />
          </section>

          <section className="pt-24">
            <h2 className="display text-3xl sm:text-4xl">Then script the other 42</h2>
            <p className="mt-3 max-w-lg text-dim">
              Members turn any hook into a full script, timed beat by beat, with cuts and B-roll to shoot.
            </p>
            <div className="mt-8 flex h-2 gap-1" aria-hidden>
              {BEATS.map((b, i) => (
                <div key={b.name} style={{ flexGrow: b.grow }} className={`rounded-full ${i === 0 ? "bg-cue" : "bg-line"}`} />
              ))}
            </div>
            <ol className="mt-4 divide-y divide-line">
              {BEATS.map((b) => (
                <li key={b.name} className="grid grid-cols-[4.5rem_1fr] gap-3 py-4">
                  <span className="text-dim tabular-nums">{b.time}</span>
                  <div>
                    <h3 className="font-semibold">{b.name}</h3>
                    <p className="mt-0.5 text-dim">{b.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="pricing" className="scroll-mt-6 pt-24">
            <h2 className="display text-3xl sm:text-4xl">One plan, everything in it</h2>
            <div className="mt-6 rounded-2xl border border-line bg-panel p-6">
              <p>
                <span className="display text-5xl">{PRICE}</span>
                <span className="text-dim"> / month</span>
              </p>
              <p className="mt-3 text-dim">
                Unlimited hooks, full timed scripts, B-roll suggestions and a library for your best ones. Cancel anytime.
              </p>
              <button onClick={openPaywall} className={`${buttonClass} mt-6 w-full sm:w-auto`}>
                Get full access
              </button>
            </div>
          </section>
        </main>

        <footer className="mt-20 border-t border-line py-8 text-sm text-dim">
          Hook Scores are AI estimates, not a promise of views.
        </footer>
      </div>

      <Paywall ref={paywall} />
    </>
  );
}
