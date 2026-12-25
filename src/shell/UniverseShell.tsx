"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { WORLDS, type WorldId } from "@/data/worlds";
import { EasterEggProvider } from "./EasterEggContext";
import { BootSequence } from "./BootSequence";
import { WorldMapHUD } from "./WorldMapHUD";
import { CommandMenu } from "./CommandMenu";
import { RecruiterMode } from "./RecruiterMode";
import { audioEngine } from "./AudioEngine";

const SingularityWorld = dynamic(
  () =>
    import("@/worlds/world1-singularity/SingularityWorld").then(
      (m) => m.SingularityWorld
    ),
  { ssr: true }
);

const GoldenHourWorld = dynamic(
  () =>
    import("@/worlds/world5-golden-hour/GoldenHourWorld").then(
      (m) => m.GoldenHourWorld
    ),
  { ssr: true }
);

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function UniverseShell() {
  const [booted, setBooted] = useState(false);
  const [activeWorld, setActiveWorld] = useState<WorldId>("singularity");
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (recruiterMode) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [recruiterMode]);

  // Observe active world section
  useEffect(() => {
    if (recruiterMode) return;
    const sections = WORLDS.map((w) =>
      document.getElementById(`world-${w.id}`)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("world-", "") as WorldId;
            setActiveWorld(id);
            audioEngine.setWorld(id);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [recruiterMode, booted]);

  // Global Ctrl/Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleJumpWorld = useCallback(
    (id: WorldId) => {
      setActiveWorld(id);
      audioEngine.setWorld(id);
      const target = document.getElementById(`world-${id}`);
      if (!target) return;
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenisInstance]
  );

  const handleToggleSound = useCallback(() => {
    const next = audioEngine.toggle();
    setSoundEnabled(next);
  }, []);

  return (
    <EasterEggProvider>
      <BootSequence onComplete={() => setBooted(true)} />

      <WorldMapHUD
        activeWorld={activeWorld}
        onJumpWorld={handleJumpWorld}
        recruiterMode={recruiterMode}
        onToggleRecruiter={() => setRecruiterMode((r) => !r)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onJumpWorld={handleJumpWorld}
        recruiterMode={recruiterMode}
        onToggleRecruiter={() => setRecruiterMode((r) => !r)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {recruiterMode ? (
        <RecruiterMode onExit={() => setRecruiterMode(false)} />
      ) : (
        <main className="relative">
          {/* World 1: Identity — The Singularity */}
          <SingularityWorld
            onJumpNext={() => handleJumpWorld("golden-hour")}
            webglSupported={webglSupported}
          />

          {/* Worlds 2–4 Scaffolds (Next phase after Worlds 1 & 5 review) */}
          {WORLDS.slice(1, 4).map((w) => (
            <section
              key={w.id}
              id={`world-${w.id}`}
              aria-label={`World ${w.code}: ${w.name}`}
              style={{
                backgroundColor: w.palette.bg,
                color: w.palette.fg,
              }}
              className="flex min-h-[42vh] items-center justify-between border-t border-white/10 px-6 py-16 sm:px-12"
            >
              <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span
                    className="font-mono-world text-xs tracking-widest uppercase"
                    style={{ color: w.palette.accent }}
                  >
                    {w.code} · {w.subtitle} · Next in Build Phase
                  </span>
                  <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                    {w.name}
                  </h2>
                </div>
                <span className="font-mono-world rounded-full border border-white/15 px-3 py-1 text-[11px] opacity-75">
                  Transition: {w.transitionToNext}
                </span>
              </div>
            </section>
          ))}

          {/* World 5: Golden Hour — The Summer of Seventeen */}
          <GoldenHourWorld webglSupported={webglSupported} />

          {/* Worlds 6–8 Scaffolds (Next phase after Worlds 1 & 5 review) */}
          {WORLDS.slice(5).map((w) => (
            <section
              key={w.id}
              id={`world-${w.id}`}
              aria-label={`World ${w.code}: ${w.name}`}
              style={{
                backgroundColor: w.palette.bg,
                color: w.palette.fg,
              }}
              className="flex min-h-[42vh] items-center justify-between border-t border-white/10 px-6 py-16 sm:px-12"
            >
              <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span
                    className="font-mono-world text-xs tracking-widest uppercase"
                    style={{ color: w.palette.accent }}
                  >
                    {w.code} · {w.subtitle} · Next in Build Phase
                  </span>
                  <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                    {w.name}
                  </h2>
                </div>
                <span className="font-mono-world rounded-full border border-white/15 px-3 py-1 text-[11px] opacity-75">
                  Transition: {w.transitionToNext}
                </span>
              </div>
            </section>
          ))}
        </main>
      )}
    </EasterEggProvider>
  );
}
