"use client";

import React from "react";
import {
  Briefcase,
  Command,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { WORLDS, type WorldId } from "@/data/worlds";
import { PROFILE } from "@/data/profile";
import { useEasterEggs } from "./EasterEggContext";

interface WorldMapHUDProps {
  activeWorld: WorldId;
  onJumpWorld: (id: WorldId) => void;
  recruiterMode: boolean;
  onToggleRecruiter: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
  onOpenSecretRoom: () => void;
}

export function WorldMapHUD({
  activeWorld,
  onJumpWorld,
  recruiterMode,
  onToggleRecruiter,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
  onOpenSecretRoom,
}: WorldMapHUDProps) {
  const { found, total, justFound } = useEasterEggs();
  const isLightWorld = activeWorld === "golden-hour" && !recruiterMode;

  const currentMeta =
    WORLDS.find((w) => w.id === activeWorld) ?? WORLDS[0];

  return (
    <>
      {/* Top Bar */}
      <header
        className={`no-print fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-4 py-3.5 transition-colors duration-500 sm:px-8 ${
          isLightWorld
            ? "bg-[#f6efe2]/75 text-[#2b1e16] backdrop-blur-md border-b border-[#2b1e16]/10"
            : "bg-[#05060b]/60 text-[#eef1f7] backdrop-blur-md border-b border-white/10"
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (recruiterMode) onToggleRecruiter();
              onJumpWorld("singularity");
            }}
            className="font-mono-world text-sm font-semibold tracking-tight"
          >
            VB<span className="text-[#b6ff3c]">/</span>22
          </button>
          <span
            className={`hidden font-mono-world text-xs sm:inline ${
              isLightWorld ? "text-[#785c48]" : "text-[#8891a5]"
            }`}
          >
            {recruiterMode
              ? "recruiter.mode"
              : `${currentMeta.code} · ${currentMeta.name}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleRecruiter}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              recruiterMode
                ? "border-[#b6ff3c] bg-[#b6ff3c] text-[#05060b]"
                : isLightWorld
                  ? "border-[#2b1e16]/20 bg-[#2b1e16]/5 text-[#2b1e16] hover:bg-[#2b1e16]/10"
                  : "border-white/15 bg-white/5 text-white hover:border-white/30"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>{recruiterMode ? "Exit Recruiter" : "Recruiter Mode"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute ambient sound" : "Enable ambient sound"}
            title={soundEnabled ? "Sound: On" : "Sound: Off"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
              isLightWorld
                ? "border-[#2b1e16]/20 bg-[#2b1e16]/5 text-[#2b1e16] hover:bg-[#2b1e16]/10"
                : "border-white/15 bg-white/5 text-white/80 hover:border-white/30"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#b6ff3c]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 font-mono-world text-xs transition ${
              isLightWorld
                ? "border-[#2b1e16]/20 bg-[#2b1e16]/5 text-[#2b1e16] hover:bg-[#2b1e16]/10"
                : "border-white/15 bg-white/5 text-white/85 hover:border-white/30"
            }`}
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>
        </div>
      </header>

      {/* Mini World Map Rail (Desktop) */}
      {!recruiterMode && (
        <nav
          aria-label="World map navigation"
          className="no-print fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex"
        >
          {WORLDS.map((w) => {
            const isActive = w.id === activeWorld;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => onJumpWorld(w.id)}
                className="group flex items-center gap-2 py-0.5 text-right"
                aria-label={`Jump to ${w.name}`}
              >
                <span
                  className={`font-mono-world text-[10px] tracking-wider uppercase transition-all ${
                    isActive
                      ? isLightWorld
                        ? "opacity-100 text-[#2b1e16] font-semibold"
                        : "opacity-100 text-[#b6ff3c] font-semibold"
                      : isLightWorld
                        ? "opacity-0 group-hover:opacity-80 text-[#785c48]"
                        : "opacity-0 group-hover:opacity-80 text-[#8891a5]"
                  }`}
                >
                  {w.code} {w.name}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    isActive
                      ? isLightWorld
                        ? "h-2.5 w-2.5 bg-[#d97706] ring-4 ring-[#d97706]/25"
                        : "h-2.5 w-2.5 bg-[#b6ff3c] ring-4 ring-[#b6ff3c]/25"
                      : isLightWorld
                        ? "h-1.5 w-1.5 bg-[#2b1e16]/30 group-hover:bg-[#2b1e16]/70"
                        : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/75"
                  }`}
                />
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenSecretRoom}
            className={`mt-2 flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono-world text-[10px] transition ${
              isLightWorld
                ? "border-[#2b1e16]/15 bg-[#f6efe2]/80 text-[#785c48] hover:border-[#d97706]"
                : "border-white/10 bg-black/50 text-[#8891a5] hover:border-[#b6ff3c]"
            }`}
            title="Inspect hidden world relics & Secret Room"
          >
            <Sparkles className="h-2.5 w-2.5 text-[#d97706]" />
            <span>
              {found.length}/{total}
            </span>
          </button>
        </nav>
      )}

      {/* Mobile Bottom World Strip */}
      {!recruiterMode && (
        <nav
          aria-label="Mobile world switcher"
          className={`no-print fixed right-3 bottom-3 left-3 z-40 flex items-center justify-between gap-1 overflow-x-auto rounded-2xl border px-2 py-1.5 backdrop-blur-md lg:hidden ${
            isLightWorld
              ? "border-[#2b1e16]/15 bg-[#f6efe2]/85 text-[#2b1e16]"
              : "border-white/15 bg-[#05060b]/85 text-[#eef1f7]"
          }`}
        >
          {WORLDS.map((w) => {
            const isActive = w.id === activeWorld;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => onJumpWorld(w.id)}
                className={`shrink-0 rounded-xl px-2.5 py-1 font-mono-world text-[11px] transition ${
                  isActive
                    ? isLightWorld
                      ? "bg-[#2b1e16] text-[#f6efe2]"
                      : "bg-[#b6ff3c] text-[#05060b] font-semibold"
                    : "opacity-65 hover:opacity-100"
                }`}
              >
                {w.code}
              </button>
            );
          })}
        </nav>
      )}

      {/* Easter egg toast */}
      {justFound && (
        <div className="no-print fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#b6ff3c]/40 bg-[#070a12]/95 px-4 py-2 font-mono-world text-xs text-[#b6ff3c] shadow-lg backdrop-blur-md">
          Relic unlocked ({found.length}/{total}) · {PROFILE.bootId}
        </div>
      )}
    </>
  );
}
