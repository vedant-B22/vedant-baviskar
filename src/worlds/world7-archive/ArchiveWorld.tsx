"use client";

import React, { useState } from "react";
import { Award, Briefcase, Cpu, Sparkles } from "lucide-react";
import {
  CERTIFICATES,
  SKILL_CLUSTERS,
  TECH_STACK,
  type CertificateItem,
} from "@/data/certificates";
import { PROFILE } from "@/data/profile";
import { useEasterEggs } from "@/shell/EasterEggContext";

const CERT_FILTERS: ("All" | CertificateItem["category"])[] = [
  "All",
  "AI & Cloud",
  "Hackathons",
  "Leadership & Other",
];

function HolographicCard({ cert }: { cert: CertificateItem }) {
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
      className="relative flex flex-col justify-between rounded-2xl border border-violet-400/20 p-5 transition-transform duration-150 ease-out hover:border-violet-400/55"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <Award className="h-4 w-4 text-[#a78bfa]" />
          <span className="font-mono-world text-[11px] text-[#9ca3af]">
            {cert.date}
          </span>
        </div>
        <h3 className="mt-3 text-base font-semibold text-[#ececf1]">
          {cert.title}
        </h3>
        <p className="mt-1 font-mono-world text-xs text-[#a78bfa]">
          {cert.issuer}
        </p>
      </div>
      {cert.credentialId && (
        <p className="mt-3 truncate border-t border-white/10 pt-2 font-mono-world text-[10px] text-[#9ca3af]">
          ID: {cert.credentialId}
        </p>
      )}
    </div>
  );
}

export function ArchiveWorld() {
  const [certFilter, setCertFilter] = useState<
    "All" | CertificateItem["category"]
  >("All");
  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-archive");

  const visibleCerts =
    certFilter === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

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
              07 · The Archive · Experience, Folios &amp; 54 Skills
            </p>
            <h2 className="mt-2 bg-gradient-to-r from-white via-[#ddd6fe] to-[#a78bfa] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              Journey &amp; Certificates
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9ca3af]">
              Tilt any holographic folio to catch the archive light, or trace
              the timeline from first startup at 16 to Vesa Studios &amp; SSPU.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-archive")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#a78bfa]/60 bg-[#a78bfa]/15 text-[#a78bfa] shadow-[0_0_20px_rgba(167,139,250,0.25)]"
                : "border-violet-500/25 bg-black/40 text-[#9ca3af] hover:border-[#a78bfa]/60 hover:text-[#a78bfa]"
            }`}
            title="World 7 Relic"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eggFound ? "Earliest Folio Unsealed" : "Folio 2024"}</span>
          </button>
        </div>

        {/* Experience & Founder Timeline */}
        <div className="mt-10">
          <div className="flex items-center gap-2 font-mono-world text-xs tracking-wider text-[#a78bfa] uppercase">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Verified Experience Timeline</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROFILE.experience.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition hover:border-violet-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-world text-[11px] text-[#a78bfa]">
                    {exp.period}
                  </span>
                  {exp.highlight && (
                    <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono-world text-[10px] text-[#ddd6fe]">
                      {exp.highlight}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-bold text-white">
                  {exp.role}
                </h3>
                <p className="text-xs font-medium text-[#c4b5fd]">{exp.org}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#9ca3af]">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Filter */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-world text-xs tracking-wider text-[#a78bfa] uppercase">
            Holographic Folios ({visibleCerts.length})
          </span>
          <div className="flex flex-wrap gap-2">
            {CERT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCertFilter(cat)}
                className={`rounded-full border px-3 py-1 font-mono-world text-xs transition ${
                  certFilter === cat
                    ? "border-[#a78bfa] bg-[#a78bfa] font-semibold text-[#09090d]"
                    : "border-white/15 bg-white/5 text-[#d1d5db] hover:border-violet-400/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => (
            <HolographicCard key={cert.id} cert={cert} />
          ))}
        </div>

        {/* Skill Clusters */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {SKILL_CLUSTERS.map((group) => (
            <div
              key={group.cluster}
              className="rounded-2xl border border-violet-400/15 bg-white/[0.02] p-5"
            >
              <div className="flex items-center gap-2 font-mono-world text-xs text-[#a78bfa] uppercase">
                <Cpu className="h-3.5 w-3.5" />
                <span>{group.cluster}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-black/35 px-2.5 py-1 text-xs text-[#e5e7eb]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Strip */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.02] p-6">
          <p className="font-mono-world text-xs tracking-wider text-[#a78bfa] uppercase">
            Core Stack &amp; Instruments
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono-world text-xs text-[#e5e7eb]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
