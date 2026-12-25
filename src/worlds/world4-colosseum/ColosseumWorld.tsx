"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles, Trophy, Zap } from "lucide-react";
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

  const activeArena = ARENAS[litIndex] ?? ARENAS[0];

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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-45"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(255,46,147,0.38), rgba(124,92,255,0.14) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-fuchsia-500/20 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#ff2e93] uppercase">
              04 · The Neon Colosseum · Light Track
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white via-[#f0abfc] to-[#ff2e93] bg-clip-text text-4xl font-bold italic tracking-tight text-transparent sm:text-5xl">
              Arenas I&apos;ve Entered
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#c4b5fd]">
              Each gate ignites along the track as you pass — showing verified
              hackathons, leadership roles, and shipped submissions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-colosseum")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#ff2e93]/60 bg-[#ff2e93]/15 text-[#ff2e93] shadow-[0_0_20px_rgba(255,46,147,0.3)]"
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
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                idx <= litIndex
                  ? "bg-gradient-to-r from-[#ff2e93] to-[#7c5cff] shadow-[0_0_14px_rgba(255,46,147,0.75)]"
                  : "bg-white/10 hover:bg-white/20"
              }`}
            />
          ))}
        </div>

        {/* Active Gate Spotlight */}
        <motion.div
          key={activeArena.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#ff2e93]/40 bg-gradient-to-r from-[#ff2e93]/12 via-[#7c5cff]/10 to-transparent p-6 backdrop-blur-md"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono-world text-xs text-[#ff2e93]">
              <Trophy className="h-4 w-4" />
              <span>
                GATE 0{litIndex + 1} ACTIVE · {activeArena.tag}
              </span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-white">
              {activeArena.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#e2e8f0]">
              {activeArena.summary}
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 px-4 py-2.5 font-mono-world text-xs text-[#f0abfc]">
            {activeArena.result}
          </div>
        </motion.div>

        {/* Gate Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARENAS.map((arena, idx) => {
            const lit = idx <= litIndex;
            const isActive = idx === litIndex;
            return (
              <button
                key={arena.id}
                type="button"
                onClick={() => setLitIndex(idx)}
                className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#ff2e93] bg-[#ff2e93]/14 shadow-[0_0_28px_rgba(255,46,147,0.22)]"
                    : lit
                    ? "border-[#ff2e93]/45 bg-[#ff2e93]/6"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-world text-[10px] tracking-wider text-[#c084fc] uppercase">
                    {arena.tag}
                  </span>
                  {lit ? (
                    <Flame className="h-4 w-4 text-[#ff2e93]" />
                  ) : (
                    <Zap className="h-4 w-4 text-white/30" />
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {arena.title}
                </h3>
                <p className="mt-1 font-mono-world text-xs text-[#ff2e93]">
                  {arena.result}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cbd5e1]">
                  {arena.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
