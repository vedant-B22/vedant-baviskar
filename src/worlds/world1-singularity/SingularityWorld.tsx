"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useEasterEggs } from "@/shell/EasterEggContext";
import { SingularityCanvas } from "./SingularityCanvas";

const MORPH_STAGES = [
  { label: "01 · Identity", caption: "GPU particle field forming Vedant Baviskar" },
  { label: "02 · Mechatronics", caption: "SSPU School of Mechatronics — kinematics & hardware" },
  { label: "03 · Engineering", caption: "Full-stack systems, AI pipelines & Vesa Studios" },
  { label: "04 · Storytelling", caption: "Author of The Summer of Seventeen" },
  { label: "05 · Portal", caption: "Diving into the next world" },
];

export function SingularityWorld({
  onJumpNext,
  webglSupported,
}: {
  onJumpNext: () => void;
  webglSupported: boolean;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [morphProgress, setMorphProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [particleCount, setParticleCount] = useState(5200);
  const { discover, found } = useEasterEggs();

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    setParticleCount(isMobile ? 2400 : 5800);

    const roleTimer = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % PROFILE.roles.length);
    }, 2600);

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(total, Math.max(0, -rect.top));
      setMorphProgress(passed / total);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearInterval(roleTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const stageIdx = Math.min(
    MORPH_STAGES.length - 1,
    Math.floor(morphProgress * MORPH_STAGES.length)
  );
  const eggFound = found.includes("egg-singularity");

  return (
    <section
      id="world-singularity"
      ref={sectionRef}
      aria-label="World 1: The Singularity"
      className="relative min-h-[260vh] bg-[#05060b] text-[#eef1f7]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-4 pt-20 pb-16 sm:px-10">
        {/* WebGL or Graceful Fallback */}
        <div className="pointer-events-auto absolute inset-0 z-0">
          {webglSupported ? (
            <SingularityCanvas
              morphProgress={morphProgress}
              particleCount={particleCount}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(182,255,60,0.12),transparent_60%)]">
              <div className="font-mono-world text-4xl font-bold tracking-[0.2em] text-white/15 sm:text-7xl">
                VEDANT BAVISKAR
              </div>
            </div>
          )}
        </div>

        {/* Top Info Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 font-mono-world text-xs backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#b6ff3c]" />
            <span>
              {PROFILE.location} · {PROFILE.availability}
            </span>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-singularity")}
            title="World 1 Relic"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-world text-[11px] backdrop-blur-md transition ${
              eggFound
                ? "border-[#b6ff3c]/50 bg-[#b6ff3c]/15 text-[#b6ff3c]"
                : "border-white/10 bg-black/40 text-[#8891a5] hover:border-[#b6ff3c]/40 hover:text-[#b6ff3c]"
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>{eggFound ? "Singularity Core Unlocked" : "Core · 01"}</span>
          </button>
        </div>

        {/* Bottom Overlay Content (keeps particle field clear in the center) */}
        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-3 rounded-2xl border border-white/10 bg-[#05060b]/70 p-5 backdrop-blur-md">
            <p className="font-mono-world text-xs tracking-wider text-[#b6ff3c] uppercase">
              {MORPH_STAGES[stageIdx].label}
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="font-mono-world text-xs text-[#22d3ee] sm:text-sm">
              {PROFILE.roles[roleIndex]}
            </p>
            <p className="text-xs leading-relaxed text-[#cbd5e1] sm:text-sm">
              {MORPH_STAGES[stageIdx].caption}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onJumpNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#b6ff3c] px-4 py-2 text-xs font-semibold text-[#05060b] transition hover:brightness-110"
              >
                <span>Enter Golden Hour</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <a
                href="https://github.com/vedant-B22"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/35"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://www.linkedin.com/in/vedant-baviskar/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/35"
              >
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PROFILE.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/10 bg-[#05060b]/70 px-3 py-2 text-left backdrop-blur-md"
                >
                  <div className="font-mono-world text-base font-bold text-[#b6ff3c]">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-[#8891a5]">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="font-mono-world text-[11px] text-[#8891a5]">
              move cursor to scatter · scroll to morph the universe
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
