"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { WORLDS } from "@/data/worlds";
import { useEasterEggs } from "@/shell/EasterEggContext";

export function SecretRoomModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { found, total, allFound } = useEasterEggs();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="vedant.os Secret Room"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-[#b6ff3c]/40 bg-[#07090f] p-6 text-[#eef1f7] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-world text-xs text-[#b6ff3c] uppercase">
                  {allFound ? "Secret Room Unlocked" : `Relic Vault (${found.length}/${total})`}
                </p>
                <h3 className="mt-1 text-2xl font-bold">
                  {allFound ? "The Architect's Observatory" : "Hidden Relics"}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close secret room"
                className="rounded-full border border-white/15 p-1.5 text-[#8891a5] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {allFound ? (
              <div className="mt-5 space-y-3 rounded-2xl border border-[#b6ff3c]/25 bg-[#b6ff3c]/5 p-4 text-sm text-[#cbd5e1]">
                <p className="flex items-center gap-2 font-mono-world text-xs text-[#b6ff3c]">
                  <Sparkles className="h-4 w-4" />
                  All {total} world relics aligned.
                </p>
                <p>
                  You explored every corner of {PROFILE.bootId} — from the GPU
                  singularity in Pune to the golden-hour pages of{" "}
                  <em>The Summer of Seventeen</em> and the Signal Tower.
                </p>
              </div>
            ) : (
              <ul className="mt-4 space-y-2 text-xs">
                {WORLDS.map((w) => {
                  const unlocked = found.includes(w.easterEggId);
                  return (
                    <li
                      key={w.id}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 ${
                        unlocked
                          ? "border-[#b6ff3c]/40 bg-[#b6ff3c]/10 text-[#b6ff3c]"
                          : "border-white/10 bg-white/[0.02] text-[#8891a5]"
                      }`}
                    >
                      <span>
                        {w.code} · {w.name}
                      </span>
                      <span className="font-mono-world text-[11px]">
                        {unlocked ? "Unlocked" : w.easterEggHint}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
