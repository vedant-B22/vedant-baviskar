"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Anchor,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Filter,
  Radio,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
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

      {/* Orbital Radar Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_65%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-cyan-500/20 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#22d3ee] uppercase">
              03 · The Shipyard · Orbital Hangar ({PROJECTS.length} Builds)
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white via-[#e2e8f0] to-[#22d3ee] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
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
                ? "border-[#f59e0b]/60 bg-[#f59e0b]/15 text-[#f59e0b] shadow-[0_0_20px_rgba(245,158,11,0.25)]"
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
              className={`rounded-full border px-3.5 py-1 font-mono-world text-xs transition ${
                filter === cat
                  ? "border-[#22d3ee] bg-[#22d3ee] font-semibold text-[#070a12] shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                  : "border-white/15 bg-white/5 text-[#cbd5e1] hover:border-cyan-400/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hangar Grid + Docking Bay */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Craft Selector Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {filteredFeatured.map((project) => {
              const isDocked = docked.id === project.id;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => setDocked(project)}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    isDocked
                      ? "border-[#22d3ee] bg-cyan-500/12 shadow-[0_0_28px_rgba(34,211,238,0.18)]"
                      : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-world text-[10px] tracking-wider text-[#7dd3fc] uppercase">
                        {project.eyebrow}
                      </span>
                      {project.score && (
                        <span className="rounded-full bg-[#22d3ee]/15 px-2 py-0.5 font-mono-world text-[10px] font-semibold text-[#22d3ee]">
                          {project.score}
                        </span>
                      )}
                      {project.status && (
                        <span className="rounded-full bg-amber-400/15 px-2 py-0.5 font-mono-world text-[10px] text-amber-300">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#94a3b8]">
                      {project.built}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {project.stack.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded bg-black/40 px-1.5 py-0.5 font-mono-world text-[10px] text-[#cbd5e1]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Docking Bay Inspector */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={docked.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="sticky top-24 rounded-3xl border border-cyan-400/30 bg-[#0b1120]/90 p-6 backdrop-blur-xl shadow-[0_0_50px_rgba(34,211,238,0.1)]"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 font-mono-world text-xs text-[#22d3ee]">
                    <Anchor className="h-4 w-4" />
                    <span>DOCKED CRAFT · TELEMETRY</span>
                  </div>
                  {docked.score && (
                    <span className="font-mono-world text-xs font-bold text-[#b6ff3c]">
                      SCORE {docked.score}
                    </span>
                  )}
                </div>

                <p className="mt-4 font-mono-world text-[11px] text-[#7dd3fc] uppercase">
                  {docked.eyebrow}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  {docked.title}
                </h3>

                <div className="mt-5 space-y-4 text-sm text-[#cbd5e1]">
                  <div>
                    <span className="font-mono-world text-[10px] tracking-wider text-[#64748b] uppercase">
                      Mission Problem
                    </span>
                    <p className="mt-1 leading-relaxed">{docked.problem}</p>
                  </div>
                  <div>
                    <span className="font-mono-world text-[10px] tracking-wider text-[#64748b] uppercase">
                      Shipped Architecture
                    </span>
                    <p className="mt-1 leading-relaxed">{docked.built}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {docked.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono-world text-[11px] text-[#7dd3fc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {docked.liveUrl && (
                    <a
                      href={docked.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#22d3ee] px-4 py-2 text-xs font-semibold text-[#070a12] transition hover:brightness-110"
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:border-cyan-400/50"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {docked.id === "vesa-os" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-2 font-mono-world text-[11px] text-amber-300">
                      <Bot className="h-3.5 w-3.5" />
                      <span>Vector AI Agent Inside</span>
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Full Shipyard Archive Toggle */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => setShowArchive((s) => !s)}
            className="inline-flex items-center gap-2 font-mono-world text-xs text-[#7dd3fc] hover:text-white"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                showArchive ? "rotate-180" : ""
              }`}
            />
            <span>
              {showArchive ? "Hide" : "Explore"} {archive.length} More Hangar
              Builds &amp; Client Vessels
            </span>
          </button>

          {showArchive && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {archive.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDocked(item)}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-cyan-400/40"
                >
                  <p className="font-mono-world text-[10px] text-[#7dd3fc] uppercase">
                    {item.eyebrow}
                  </p>
                  <h4 className="mt-1 font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs text-[#94a3b8]">
                    {item.built}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
