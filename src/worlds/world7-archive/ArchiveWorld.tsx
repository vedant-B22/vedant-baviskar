"use client";

import React, { useState } from "react";
import { Award, Sparkles } from "lucide-react";
import { CERTIFICATES, TECH_STACK } from "@/data/certificates";
import { useEasterEggs } from "@/shell/EasterEggContext";

function HolographicCard({
  title,
  issuer,
  date,
}: {
  title: string;
  issuer: string;
  date: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 14,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        backgroundImage: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(167,139,250,0.22), rgba(255,255,255,0.03) 55%)`,
      }}
      className="relative rounded-2xl border border-violet-400/20 p-5 transition-transform duration-150 ease-out hover:border-violet-400/55"
    >
      <div className="flex items-center justify-between gap-2">
        <Award className="h-4 w-4 text-[#a78bfa]" />
        <span className="font-mono-world text-[11px] text-[#9ca3af]">
          {date}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-[#ececf1]">{title}</h3>
      <p className="mt-1 font-mono-world text-xs text-[#a78bfa]">{issuer}</p>
    </div>
  );
}

export function ArchiveWorld() {
  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-archive");

  return (
    <section
      id="world-archive"
      aria-label="World 7: The Archive — Journey & Certificates"
      className="relative overflow-hidden bg-[#09090d] px-4 py-24 text-[#ececf1] sm:px-10 sm:py-32 lg:pr-44"
    >
      {/* Infinite Library Tunnel Perspective Ribs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(167,139,250,0.12) 0px, rgba(167,139,250,0.12) 1px, transparent 1px, transparent 96px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-violet-500/20 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#a78bfa] uppercase">
              07 · The Archive · Infinite Library
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Journey & Certificates
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9ca3af]">
              Tilt any holographic folio to catch the archive light.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-archive")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#a78bfa]/60 bg-[#a78bfa]/15 text-[#a78bfa]"
                : "border-violet-500/25 bg-black/40 text-[#9ca3af] hover:border-[#a78bfa]/60 hover:text-[#a78bfa]"
            }`}
            title="World 7 Relic"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eggFound ? "Earliest Folio Unsealed" : "Folio 2024"}</span>
          </button>
        </div>

        {/* Floor Timeline Ribbon */}
        <div className="mt-8 flex items-center gap-3 overflow-x-auto pb-2 font-mono-world text-xs text-[#9ca3af]">
          <span className="shrink-0 rounded-full border border-violet-400/30 bg-violet-950/30 px-3 py-1 text-[#a78bfa]">
            2024 · Manupatra Law
          </span>
          <span>→</span>
          <span className="shrink-0 rounded-full border border-violet-400/30 bg-violet-950/30 px-3 py-1 text-[#a78bfa]">
            2025 · Google Cloud & AI Foundations
          </span>
          <span>→</span>
          <span className="shrink-0 rounded-full border border-violet-400/30 bg-violet-950/30 px-3 py-1 text-[#a78bfa]">
            2026 · Anthropic MCP · Gen AI APAC · Hack2skill
          </span>
        </div>

        {/* Holographic Cert Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert) => (
            <HolographicCard
              key={cert.id}
              title={cert.title}
              issuer={cert.issuer}
              date={cert.date}
            />
          ))}
        </div>

        {/* Stack Strip */}
        <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-world text-xs text-[#cbd5e1]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
