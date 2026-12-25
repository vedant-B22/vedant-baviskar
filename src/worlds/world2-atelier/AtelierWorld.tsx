"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Flame, Layers, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { useEasterEggs } from "@/shell/EasterEggContext";

const ATELIER_WORK_IDS = [
  "verre-watches",
  "caffeine-addict",
  "cenere-pizza",
  "property-page",
  "ssk-engineering",
  "jashn",
];

const PANEL_ACCENTS: Record<string, string> = {
  "verre-watches": "from-amber-400/20 via-slate-900/60 to-transparent",
  "caffeine-addict": "from-orange-500/20 via-stone-900/60 to-transparent",
  "cenere-pizza": "from-rose-500/20 via-neutral-900/60 to-transparent",
  "property-page": "from-emerald-400/20 via-slate-900/60 to-transparent",
  "ssk-engineering": "from-sky-400/20 via-slate-900/60 to-transparent",
  jashn: "from-violet-400/20 via-indigo-950/60 to-transparent",
};

export function AtelierWorld() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [activeService, setActiveService] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-atelier");

  const clientPanels = PROJECTS.filter((p) => ATELIER_WORK_IDS.includes(p.id));

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="world-atelier"
      aria-label="World 2: Vesa Studios — The Design Atelier"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#0b0c10] px-4 py-24 text-[#f5f6fa] sm:px-10 sm:py-32 lg:pr-44"
    >
      {/* Liquid ink & chrome radial field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(720px circle at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.16), rgba(226, 232, 240, 0.05) 38%, transparent 72%)`,
        }}
      />

      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#38bdf8] uppercase">
              02 · The Design Atelier · {PROFILE.agency.role}
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white via-[#e2e8f0] to-[#38bdf8] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              {PROFILE.agency.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94a3b8]">
              {PROFILE.agency.summary}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => discover("egg-atelier")}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
                eggFound
                  ? "border-[#38bdf8]/60 bg-[#38bdf8]/15 text-[#38bdf8] shadow-[0_0_20px_rgba(56,189,248,0.25)]"
                  : "border-white/15 bg-white/5 text-[#94a3b8] hover:border-[#38bdf8]/50 hover:text-[#38bdf8]"
              }`}
              title="World 2 Relic"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{eggFound ? "Chrome Seal Rippled" : "Chrome Seal"}</span>
            </button>
            <a
              href={PROFILE.agency.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f6fa] px-4 py-2 text-xs font-semibold text-[#0b0c10] transition hover:bg-[#38bdf8]"
            >
              <span>vesastudios.site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Founder Origin Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-[#38bdf8]/[0.05] px-5 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <Flame className="h-4 w-4 shrink-0 text-[#38bdf8]" />
            <p className="text-xs text-[#cbd5e1] sm:text-sm">
              <span className="font-semibold text-white">Origin Story:</span>{" "}
              Started entrepreneurship at 16 with{" "}
              <span className="text-[#38bdf8]">Sharara Fashion</span> (luxury
              e-commerce), now scaling{" "}
              <span className="text-white font-medium">Vesa Studios</span>{" "}
              across brand, 3D web &amp; AI automation.
            </p>
          </div>
          <span className="font-mono-world text-[11px] text-[#94a3b8]">
            EST. MAR 2026 · GLOBAL
          </span>
        </div>

        {/* Interactive Services Strip */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PROFILE.agency.services.map((service) => {
            const active = activeService === service;
            return (
              <button
                key={service}
                type="button"
                onClick={() =>
                  setActiveService(active ? null : service)
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-world text-xs backdrop-blur-md transition ${
                  active
                    ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white shadow-[0_0_16px_rgba(56,189,248,0.25)]"
                    : "border-white/15 bg-white/[0.04] text-[#e2e8f0] hover:border-[#38bdf8]/50"
                }`}
              >
                <Layers className="h-3 w-3 text-[#38bdf8]" />
                {service}
              </button>
            );
          })}
        </div>

        {/* Client Showcase Panels */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clientPanels.map((panel, idx) => (
            <motion.button
              key={panel.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => setSelected(panel)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03] p-6 text-left backdrop-blur-md transition hover:border-[#38bdf8]/50 hover:shadow-[0_20px_50px_rgba(56,189,248,0.12)]"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity group-hover:opacity-90 ${
                  PANEL_ACCENTS[panel.id] ??
                  "from-sky-500/15 via-transparent to-transparent"
                }`}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-world text-[10px] tracking-widest text-[#38bdf8] uppercase">
                    {panel.eyebrow}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#94a3b8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                  {panel.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">
                  {panel.built}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-1.5">
                {panel.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 font-mono-world text-[10px] text-[#94a3b8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#10131a] p-6 text-[#f5f6fa] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-world text-[11px] text-[#38bdf8] uppercase">
                    {selected.eyebrow}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">{selected.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="rounded-full border border-white/15 p-1.5 text-[#94a3b8] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm text-[#cbd5e1]">
                <div>
                  <span className="font-mono-world text-[11px] text-[#94a3b8] uppercase">
                    Challenge
                  </span>
                  <p className="mt-1 leading-relaxed">{selected.problem}</p>
                </div>
                <div>
                  <span className="font-mono-world text-[11px] text-[#94a3b8] uppercase">
                    Solution
                  </span>
                  <p className="mt-1 leading-relaxed">{selected.built}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {selected.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-world text-xs text-[#38bdf8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2">
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-4 py-2 text-xs font-semibold text-[#0b0c10] hover:brightness-110"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
