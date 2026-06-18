"use client";

import { useState } from "react";

const moods = [
  { label: "Calm", emoji: "🌿" },
  { label: "Reflective", emoji: "✨" },
  { label: "Quiet", emoji: "🌙" },
  { label: "Brave", emoji: "🔥" },
  { label: "Safe", emoji: "🛖" },
];

export default function LandingHero() {
  const [activeMood, setActiveMood] = useState(moods[0].label);

  return (
    <section className="relative isolate overflow-hidden px-6 py-16 sm:px-10 lg:px-12">
      <div className="landing-bg absolute inset-0 -z-20" />
      <div className="landing-overlay absolute inset-0 -z-10 rounded-lg" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_transparent_32%)]" />
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 rounded-full bg-[#b8b0ff]/40 blur-3xl" style={{ width: "46rem", height: "23rem" }} />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 backdrop-blur">
              A privacy-first emotional vault, shaped like a calm anime garden.
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              Store your thoughts safely, share when you choose, and tune your mood every day.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Personal Space keeps your private reflections encrypted. House of Commons lets you give anonymous support without noise. Mood Board helps you select how you feel and what kind of space you need.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/personal-space"
                className="inline-flex items-center justify-center rounded-full bg-[#7c6cff] px-8 py-4 text-base font-semibold text-white shadow-[0_18px_60px_rgba(124,108,255,0.28)] transition hover:bg-[#6853ff]"
              >
                Enter Personal Space
              </a>
              <a href="/house-of-commons" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-900 transition hover:border-slate-400">
                Visit House of Commons
              </a>
            </div>
          </div>

          <div className="relative w-full max-w-md rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_28px_90px_rgba(125,100,255,0.18)] backdrop-blur">
            <div className="absolute inset-x-0 top-0 h-2 rounded-full bg-gradient-to-r from-[#7c6cff] via-[#c19cff] to-[#e8d5ff]" />
            <div className="relative mt-2 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6754d7]">Mood Board</p>
                <p className="mt-2 text-sm text-slate-600">Choose the space you need for today.</p>
              </div>
              <span className="inline-flex rounded-full bg-[#f2edff] px-3 py-1 text-sm font-semibold text-[#6e57ff]">Selected: {activeMood}</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {moods.map((mood) => (
                <button
                  key={mood.label}
                  type="button"
                  onClick={() => setActiveMood(mood.label)}
                  className={`rounded-3xl border px-4 py-4 text-left transition ${
                    activeMood === mood.label
                      ? "border-[#7c6cff] bg-[#f4efff] text-slate-950 shadow-[0_16px_32px_rgba(124,108,255,0.16)]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#dac7ff] hover:bg-[#faf7ff]"
                  }`}
                >
                  <span className="mb-2 block text-3xl">{mood.emoji}</span>
                  <span className="block text-sm font-semibold">{mood.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 rounded-3xl bg-[#fbf5ff] p-4 text-sm text-slate-700">
              {activeMood === "Calm" && <p>Calm mode gives you a quiet space for gentle reflection and slow breathing.</p>}
              {activeMood === "Reflective" && <p>Reflective mode nudges you to explore patterns, feelings, and what matters most.</p>}
              {activeMood === "Quiet" && <p>Quiet mode keeps the interface soft and simple so your thoughts flow without distraction.</p>}
              {activeMood === "Brave" && <p>Brave mode encourages honesty, courage, and facing what’s been on your mind.</p>}
              {activeMood === "Safe" && <p>Safe mode wraps your mood in privacy-first controls and protective boundaries.</p>}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <a href="/personal-space" className="group rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_50px_rgba(99,79,255,0.08)] transition hover:-translate-y-1 hover:border-[#e7d9ff] hover:bg-[#f9f4ff]">
            <div className="flex items-center justify-between gap-3 text-slate-900">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#ede8ff] text-2xl">🪴</span>
              <span className="rounded-full bg-[#f4efff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#6754d7]">Private</span>
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-950">Personal Space</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">A secure journaling space for your private dumps, self-reflection, and personal growth.</p>
          </a>

          <a href="/house-of-commons" className="group rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_50px_rgba(99,79,255,0.08)] transition hover:-translate-y-1 hover:border-[#e7d9ff] hover:bg-[#f9f4ff]">
            <div className="flex items-center justify-between gap-3 text-slate-900">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#fff0f8] text-2xl">🏛️</span>
              <span className="rounded-full bg-[#fff1f7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#d46c9c]">Anonymous</span>
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-950">House of Commons</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Offer thoughtful advice to others and interact without identity, noise, or popularity games.</p>
          </a>

          <a href="/mood-board" className="group rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_50px_rgba(99,79,255,0.08)] transition hover:-translate-y-1 hover:border-[#e7d9ff] hover:bg-[#f9f4ff]">
            <div className="flex items-center justify-between gap-3 text-slate-900">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#eff9ff] text-2xl">🎴</span>
              <span className="rounded-full bg-[#eef7ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#5798d6]">Mood</span>
            </div>
            <h2 className="mt-6 text-xl font-semibold text-slate-950">Floating Mood Board</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Select the tone for your day and orient the app toward calm, courage, or quiet support.</p>
          </a>
        </div>
      </div>
    </section>
  );
}
