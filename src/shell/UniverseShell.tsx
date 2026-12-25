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
import { WorldTransition } from "./WorldTransition";
import { CustomCursor } from "./CustomCursor";
import { audioEngine } from "./AudioEngine";
import { SecretRoomModal } from "@/worlds/world8-signal/SecretRoomModal";

const SingularityWorld = dynamic(
  () =>
    import("@/worlds/world1-singularity/SingularityWorld").then(
      (m) => m.SingularityWorld
    ),
  { ssr: true }
);
const AtelierWorld = dynamic(
  () =>
    import("@/worlds/world2-atelier/AtelierWorld").then((m) => m.AtelierWorld),
  { ssr: true }
);
const ShipyardWorld = dynamic(
  () =>
    import("@/worlds/world3-shipyard/ShipyardWorld").then(
      (m) => m.ShipyardWorld
    ),
  { ssr: true }
);
const ColosseumWorld = dynamic(
  () =>
    import("@/worlds/world4-colosseum/ColosseumWorld").then(
      (m) => m.ColosseumWorld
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
const AssemblyWorld = dynamic(
  () =>
    import("@/worlds/world6-assembly/AssemblyWorld").then(
      (m) => m.AssemblyWorld
    ),
  { ssr: true }
);
const ArchiveWorld = dynamic(
  () =>
    import("@/worlds/world7-archive/ArchiveWorld").then((m) => m.ArchiveWorld),
  { ssr: true }
);
const SignalWorld = dynamic(
  () =>
    import("@/worlds/world8-signal/SignalWorld").then((m) => m.SignalWorld),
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
  const [secretOpen, setSecretOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  useEffect(() => {
    if (recruiterMode) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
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
        lenisInstance.scrollTo(target, { duration: 1.05 });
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
      <CustomCursor activeWorld={activeWorld} disabled={recruiterMode} />

      <WorldMapHUD
        activeWorld={activeWorld}
        onJumpWorld={handleJumpWorld}
        recruiterMode={recruiterMode}
        onToggleRecruiter={() => setRecruiterMode((r) => !r)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenSecretRoom={() => setSecretOpen(true)}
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

      <SecretRoomModal open={secretOpen} onClose={() => setSecretOpen(false)} />

      {recruiterMode ? (
        <RecruiterMode onExit={() => setRecruiterMode(false)} />
      ) : (
        <main className="relative">
          <SingularityWorld
            onJumpNext={() => handleJumpWorld("atelier")}
            webglSupported={webglSupported}
          />
          <WorldTransition
            fromBg="#05060b"
            toBg="#0b0c10"
            accent="#38bdf8"
            label="Portal Dive → Atelier"
          />

          <AtelierWorld />
          <WorldTransition
            fromBg="#0b0c10"
            toBg="#070a12"
            accent="#22d3ee"
            label="Ink Flood → Shipyard"
          />

          <ShipyardWorld />
          <WorldTransition
            fromBg="#070a12"
            toBg="#080410"
            accent="#ff2e93"
            label="Warp Jump → Colosseum"
          />

          <ColosseumWorld />
          <WorldTransition
            fromBg="#080410"
            toBg="#f6efe2"
            accent="#d97706"
            label="Page Burn → Golden Hour"
          />

          <GoldenHourWorld webglSupported={webglSupported} />
          <WorldTransition
            fromBg="#f6efe2"
            toBg="#070d14"
            accent="#34d399"
            label="Constellation Collapse → Assembly"
          />

          <AssemblyWorld />
          <WorldTransition
            fromBg="#070d14"
            toBg="#09090d"
            accent="#a78bfa"
            label="Rib Extrusion → Archive"
          />

          <ArchiveWorld />
          <WorldTransition
            fromBg="#09090d"
            toBg="#04060c"
            accent="#38bdf8"
            label="Skyward Opening → Signal Tower"
          />

          <SignalWorld />
        </main>
      )}
    </EasterEggProvider>
  );
}
