"use client";

import React, { useState } from "react";
import { Anchor, ArrowUpRight, Bot, Filter, Radio } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/projects";
import { useEasterEggs } from "@/shell/EasterEggContext";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Hackathons",
  "AI",
  "SaaS",
  "Web & Clients",
];

export function ShipyardWorld() {
  const featured = PROJECTS.filter((p) => p.featured);
  const archive = PROJECTS.filter((p) => !p.featured);

  const [docked, setDocked] = useState<ProjectItem>(featured[0]);
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [showArchive, setShowArchive] = useState(false);

  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-shipyard");

  const filteredFeatured =
    filter === "All"
      ? featured
      : featured.filter((p) => p.categories.includes(filter));

  return (
    <section
      id="world-shipyard"
      aria-label="World 3: The Shipyard — Builds"
      className="relative overflow-hidden bg-[#070a12] px-4 py-24 text-[#e2e8f0] sm:px-10 sm:py-32 lg:pr-44"
    >
      {/* Orbital hangar grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,211,238,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.16) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-cyan-500/20 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#22d3ee] uppercase">
              03 · The Shipyard · Orbital Hangar
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Craft I&apos;ve Shipped
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
              Select any craft to dock and inspect the problem, architecture,
              stack, and live telemetry.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-shipyard")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#f59e0b]/60 bg-[#f59e0b]/15 text-[#f59e0b]"
                : "border-cyan-500/25 bg-black/40 text-[#7dd3fc] hover:border-[#f59e0b]/60 hover:text-[#f59e0b]"
            }`}
            title="World 3 Relic"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>
              {eggFound ? "Vector Beacon Docked" : "Unmarked Vector Beacon"}
            </span>
          </button>
        </div>

        {/* Category Filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Filter className="mr-1 h-3.5 w-3.5 text-[#22d3ee]" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-3 py-1 font-mono-world text-xs transition ${
                filter === cat
                  ? "border-[#22d3ee] bg-[#22d3ee] font-semibold text-[#070a12]"
                  : "border-white/15 bg-white/5 text-[#cbd5e1] hover:border-cyan-400/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hangar Grid + Docking Bay */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {filteredFeatured.map((craft) => {
              const isDocked = docked.id === craft.id;
              return (
                <button
                  key={craft.id}
                  type="button"
                  onClick={() => setDocked(craft)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    isDocked
                      ? "border-[#22d3ee] bg-cyan-950/35 shadow-[0_0_24px_rgba(34,211,238,0.18)]"
                      : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-world text-[10px] text-[#7dd3fc]">
                      {craft.eyebrow}
                    </span>
                    {craft.score && (
                      <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono-world text-[10px] font-semibold text-emerald-300">
                        {craft.score}
                      </span>
                    )}
                    {craft.status && (
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-world text-[10px] font-semibold text-amber-300">
                        {craft.status}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-lg font-bold">{craft.title}</h3>
                    <Anchor
                      className={`h-4 w-4 ${
                        isDocked ? "text-[#22d3ee]" : "text-white/25"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Docking Telemetry Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#22d3ee]/40 bg-[#0b1120]/90 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="font-mono-world text-xs text-[#22d3ee] uppercase">
                  Docked Craft · {docked.eyebrow}
                </span>
                {docked.id === "vesa-os" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono-world text-[11px] text-amber-300">
                    <Bot className="h-3 w-3" /> Vector AI
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-2xl font-bold">{docked.title}</h3>
              {docked.score && (
                <p className="mt-1 font-mono-world text-xs text-emerald-300">
                  Evaluated Score: {docked.score}
                </p>
              )}
              {docked.status && (
                <p className="mt-1 font-mono-world text-xs text-amber-300">
                  Status: {docked.status}
                </p>
              )}

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <div className="font-mono-world text-[11px] text-[#7dd3fc] uppercase">
                    Problem
                  </div>
                  <p className="mt-1 text-[#cbd5e1]">{docked.problem}</p>
                </div>
                <div>
                  <div className="font-mono-world text-[11px] text-[#7dd3fc] uppercase">
                    What I Built
                  </div>
                  <p className="mt-1 text-[#cbd5e1]">{docked.built}</p>
                </div>
                <div>
                  <div className="font-mono-world text-[11px] text-[#7dd3fc] uppercase">
                    Stack
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {docked.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-cyan-500/25 bg-cyan-950/40 px-2 py-0.5 font-mono-world text-xs text-cyan-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                {docked.liveUrl && (
                  <a
                    href={docked.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#22d3ee] px-4 py-2 text-xs font-semibold text-[#070a12]"
                  >
                    <span>Launch Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {docked.githubUrl && (
                  <a
                    href={docked.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:border-cyan-400"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full Repo Archive Toggle */}
        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowArchive((v) => !v)}
            className="font-mono-world text-xs text-[#7dd3fc] underline-offset-4 hover:underline"
          >
            {showArchive
              ? "Hide Additional Hangar Craft ▲"
              : `Inspect All ${archive.length} Additional Repositories ▼`}
          </button>

          {showArchive && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((item) => (
                <a
                  key={item.id}
                  href={item.liveUrl || item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-cyan-400/40"
                >
                  <div>
                    <div className="font-mono-world text-[10px] text-[#7dd3fc]">
                      {item.eyebrow}
                    </div>
                    <div className="mt-1 font-semibold">{item.title}</div>
                    <p className="mt-1 text-xs text-[#94a3b8]">{item.built}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 font-mono-world text-[11px] text-[#22d3ee]">
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
