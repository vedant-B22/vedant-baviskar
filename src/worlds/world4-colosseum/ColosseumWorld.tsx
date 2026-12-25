"use client";

import React, { useEffect, useRef, useState } from "react";
import { Flame, Sparkles, Zap } from "lucide-react";
import { ARENAS } from "@/data/arenas";
import { useEasterEggs } from "@/shell/EasterEggContext";

export function ColosseumWorld() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [litIndex, setLitIndex] = useState(0);
  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-colosseum");

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height)
      );
      const idx = Math.min(
        ARENAS.length - 1,
        Math.floor(progress * ARENAS.length)
      );
      setLitIndex(idx);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="world-colosseum"
      ref={sectionRef}
      aria-label="World 4: The Neon Colosseum — Arenas"
      className="relative overflow-hidden bg-[#080410] px-4 py-24 text-[#f8fafc] sm:px-10 sm:py-32 lg:pr-44"
    >
      {/* Perspective Neon Light Track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(255,46,147,0.35), rgba(124,92,255,0.12) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-fuchsia-500/20 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#ff2e93] uppercase">
              04 · The Neon Colosseum · Light Track
            </p>
            <h2 className="mt-2 text-4xl font-bold italic tracking-tight sm:text-5xl">
              Arenas I&apos;ve Entered
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#c4b5fd]">
              Each gate ignites along the track as you pass — showing verified
              participation, roles, and real submissions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-colosseum")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#ff2e93]/60 bg-[#ff2e93]/15 text-[#ff2e93]"
                : "border-fuchsia-500/25 bg-black/40 text-[#c084fc] hover:border-[#ff2e93]/60 hover:text-[#ff2e93]"
            }`}
            title="World 4 Relic"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eggFound ? "Secret Gate Ignited" : "Gate Ω"}</span>
          </button>
        </div>

        {/* Light Track Progress */}
        <div className="mt-8 flex items-center gap-2">
          {ARENAS.map((a, idx) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setLitIndex(idx)}
              aria-label={`Ignite gate ${a.title}`}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                idx <= litIndex
                  ? "bg-gradient-to-r from-[#ff2e93] to-[#7c5cff] shadow-[0_0_12px_rgba(255,46,147,0.7)]"
                  : "bg-white/10"
              }`}
            />
          ))}
        </div>

        {/* Gate Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARENAS.map((arena, idx) => {
            const ignited = idx <= litIndex;
            const current = idx === litIndex;
            return (
              <article
                key={arena.id}
                onMouseEnter={() => setLitIndex(idx)}
                className={`relative rounded-2xl border p-5 transition-all duration-300 ${
                  current
                    ? "border-[#ff2e93] bg-[#160926] shadow-[0_0_32px_rgba(255,46,147,0.22)] -translate-y-1"
                    : ignited
                      ? "border-fuchsia-500/35 bg-white/[0.04]"
                      : "border-white/10 bg-white/[0.02] opacity-75"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-world text-[10px] tracking-wider text-[#ff2e93]">
                    GATE 0{idx + 1}
                  </span>
                  {ignited ? (
                    <Flame className="h-4 w-4 text-[#ff2e93]" />
                  ) : (
                    <Zap className="h-4 w-4 text-white/25" />
                  )}
                </div>

                <h3 className="mt-3 text-lg font-bold">{arena.title}</h3>
                <p className="mt-1 font-mono-world text-[11px] text-[#c084fc]">
                  {arena.result}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">
                  {arena.summary}
                </p>
                <div className="mt-3 font-mono-world text-[10px] text-white/45">
                  {arena.tag}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
