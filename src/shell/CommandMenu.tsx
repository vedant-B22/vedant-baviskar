"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FileText,
  Search,
  Volume2,
  VolumeX,
} from "lucide-react";
import { WORLDS, type WorldId } from "@/data/worlds";
import { PROFILE } from "@/data/profile";
import { BOOK_DATA } from "@/data/book";

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  onJumpWorld: (id: WorldId) => void;
  recruiterMode: boolean;
  onToggleRecruiter: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  group: "Worlds" | "Modes" | "Links";
  icon: "world" | "mode" | "sound" | "external";
  run: () => void;
}

export function CommandMenu({
  open,
  onClose,
  onJumpWorld,
  recruiterMode,
  onToggleRecruiter,
  soundEnabled,
  onToggleSound,
}: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const worldItems: CommandAction[] = WORLDS.map((w) => ({
      id: `world-${w.id}`,
      label: `${w.code} · ${w.name}`,
      hint: w.subtitle,
      group: "Worlds",
      icon: "world",
      run: () => {
        if (recruiterMode) onToggleRecruiter();
        onJumpWorld(w.id);
        onClose();
      },
    }));

    const modeItems: CommandAction[] = [
      {
        id: "toggle-recruiter",
        label: recruiterMode ? "Exit Recruiter Mode" : "Enter Recruiter Mode",
        hint: "Fast single-page view + résumé",
        group: "Modes",
        icon: "mode",
        run: () => {
          onToggleRecruiter();
          onClose();
        },
      },
      {
        id: "toggle-sound",
        label: soundEnabled ? "Mute Ambient Sound" : "Enable Ambient Sound",
        hint: "Per-world Web Audio synth",
        group: "Modes",
        icon: "sound",
        run: () => {
          onToggleSound();
          onClose();
        },
      },
    ];

    const linkItems: CommandAction[] = [
      ...PROFILE.links.map((l) => ({
        id: `link-${l.label}`,
        label: `${l.label} ↗`,
        hint: l.handle,
        group: "Links" as const,
        icon: "external" as const,
        run: () => {
          window.open(l.href, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      {
        id: "link-book-amazon",
        label: "The Summer of Seventeen (Amazon) ↗",
        hint: "Buy paperback / e-book",
        group: "Links",
        icon: "external",
        run: () => {
          window.open(BOOK_DATA.links.amazonBuy, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...worldItems, ...modeItems, ...linkItems];
  }, [
    onClose,
    onJumpWorld,
    onToggleRecruiter,
    onToggleSound,
    recruiterMode,
    soundEnabled,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="vedant.os command menu"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d14]/95 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#8891a5]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to… (try: singularity, book, recruiter, github, vesa)"
                className="w-full bg-transparent text-sm text-[#eef1f7] placeholder:text-[#8891a5] focus:outline-none"
              />
              <kbd className="font-mono-world rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-[#8891a5]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-[#8891a5]">
                  No matching world or command.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                        selected
                          ? "bg-white/10 text-white"
                          : "text-[#cbd5e1] hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon === "world" && (
                          <Compass className="h-4 w-4 text-[#b6ff3c]" />
                        )}
                        {item.icon === "mode" && (
                          <FileText className="h-4 w-4 text-[#22d3ee]" />
                        )}
                        {item.icon === "sound" &&
                          (soundEnabled ? (
                            <Volume2 className="h-4 w-4 text-[#b6ff3c]" />
                          ) : (
                            <VolumeX className="h-4 w-4 text-[#8891a5]" />
                          ))}
                        {item.icon === "external" && (
                          <ArrowUpRight className="h-4 w-4 text-[#8891a5]" />
                        )}
                        <div>
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="text-xs text-[#8891a5]">{item.hint}</div>
                        </div>
                      </div>
                      <span className="font-mono-world text-[10px] tracking-wider text-[#8891a5] uppercase">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
