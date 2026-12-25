"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { useEasterEggs } from "@/shell/EasterEggContext";

const ATELIER_WORK_IDS = [
  "verre-watches",
  "caffeine-addict",
  "cenere-pizza",
  "ssk-engineering",
];

export function AtelierWorld() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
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
          background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.14), rgba(226, 232, 240, 0.04) 40%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#38bdf8] uppercase">
              02 · The Design Atelier · {PROFILE.agency.role}
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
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
                  ? "border-[#38bdf8]/60 bg-[#38bdf8]/15 text-[#38bdf8]"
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

        {/* Services Strip */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PROFILE.agency.services.map((service) => (
            <span
              key={service}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono-world text-xs text-[#e2e8f0] backdrop-blur-md"
            >
              <Layers className="h-3 w-3 text-[#38bdf8]" />
              {service}
            </span>
          ))}
        </div>

        {/* Floating Glass & Chrome Brand Panels */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {clientPanels.map((panel, idx) => (
            <motion.button
              key={panel.id}
              type="button"
              onClick={() => setSelected(panel)}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent p-6 text-left backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#38bdf8]/10 blur-2xl transition duration-500 group-hover:scale-150 group-hover:bg-[#38bdf8]/20" />
              <div className="flex items-center justify-between">
                <span className="font-mono-world text-[11px] tracking-wider text-[#38bdf8]">
                  PANEL 0{idx + 1} · {panel.eyebrow}
                </span>
                <span className="font-mono-world text-[11px] text-[#94a3b8] group-hover:text-white">
                  Unfold →
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold tracking-tight">
                  {panel.title}
                </h3>
                <p className="mt-2 text-sm text-[#cbd5e1]">{panel.built}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {panel.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 font-mono-world text-[11px] text-[#cbd5e1]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Unfolded Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} case study`}
              className="w-full max-w-lg rounded-3xl border border-white/20 bg-[#10131b] p-6 text-[#f5f6fa] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-world text-xs text-[#38bdf8]">
                    {selected.eyebrow}
                  </span>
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
              <div className="mt-5 space-y-3 text-sm text-[#cbd5e1]">
                <div>
                  <div className="font-mono-world text-[11px] text-[#94a3b8] uppercase">
                    Brief
                  </div>
                  <p className="mt-1">{selected.problem}</p>
                </div>
                <div>
                  <div className="font-mono-world text-[11px] text-[#94a3b8] uppercase">
                    Execution
                  </div>
                  <p className="mt-1">{selected.built}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono-world text-xs text-[#94a3b8]">
                  Vesa Studios Client Panel
                </span>
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8] px-4 py-2 text-xs font-semibold text-[#0b0c10]"
                  >
                    <span>Repository</span>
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
