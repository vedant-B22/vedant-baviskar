"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  "vedant.os v2.6 // kernel init",
  "mounting /worlds/singularity ... ok",
  "mounting /worlds/golden-hour ... ok",
  "loading telemetry: sspu.mechatronics · vesastudios.site",
  "opening portal ->",
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shattering, setShattering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const alreadyBooted = window.sessionStorage.getItem("vedant_os_booted");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (alreadyBooted || reduced) {
      onComplete();
      return;
    }

    setVisible(true);
    let frame = 0;
    const start = performance.now();
    const duration = 1850; // < 2.5s total including shatter

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        triggerShatter();
      }
    };

    frame = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        triggerShatter();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerShatter = () => {
    if (shattering) return;
    setShattering(true);
    window.sessionStorage.setItem("vedant_os_booted", "1");

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const shards = Array.from({ length: 140 }, (_, i) => {
          const angle = (i / 140) * Math.PI * 2 + Math.random() * 0.2;
          const speed = 4 + Math.random() * 14;
          return {
            x: cx + (Math.random() - 0.5) * 180,
            y: cy + (Math.random() - 0.5) * 80,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 2 + Math.random() * 3.5,
            color: i % 3 === 0 ? "#b6ff3c" : i % 3 === 1 ? "#7c5cff" : "#eef1f7",
            alpha: 1,
          };
        });

        let animId = 0;
        const render = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          let alive = false;
          for (const s of shards) {
            s.x += s.vx;
            s.y += s.vy;
            s.vx *= 1.03;
            s.vy *= 1.03;
            s.alpha -= 0.032;
            if (s.alpha > 0) {
              alive = true;
              ctx.globalAlpha = Math.max(0, s.alpha);
              ctx.fillStyle = s.color;
              ctx.fillRect(s.x, s.y, s.size, s.size);
            }
          }
          if (alive) {
            animId = requestAnimationFrame(render);
          }
        };
        animId = requestAnimationFrame(render);
        window.setTimeout(() => cancelAnimationFrame(animId), 700);
      }
    }

    window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 520);
  };

  const activeLineCount = Math.min(
    BOOT_LINES.length,
    Math.max(1, Math.ceil((progress / 100) * BOOT_LINES.length))
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040508] text-[#eef1f7] select-none"
          role="dialog"
          aria-label="vedant.os boot sequence"
        >
          <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 h-full w-full"
          />

          <motion.div
            animate={
              shattering
                ? { scale: 1.35, opacity: 0, filter: "blur(8px)" }
                : { scale: 1, opacity: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.35 }}
            className="relative z-10 w-full max-w-lg px-6"
          >
            <div className="mb-6 flex items-baseline justify-between font-mono-world text-xs tracking-widest text-[#8891a5] uppercase">
              <span>booting vedant.os</span>
              <span className="text-[#b6ff3c] tabular-nums">{progress}%</span>
            </div>

            <div className="mb-6 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#b6ff3c] via-[#22d3ee] to-[#7c5cff] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="space-y-1.5 font-mono-world text-xs sm:text-sm">
              {BOOT_LINES.slice(0, activeLineCount).map((line, idx) => (
                <div
                  key={line}
                  className={
                    idx === activeLineCount - 1
                      ? "text-[#b6ff3c]"
                      : "text-[#8891a5]"
                  }
                >
                  <span className="mr-2 text-white/30">$</span>
                  {line}
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={triggerShatter}
                className="font-mono-world rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] tracking-wider text-white/70 uppercase transition hover:border-[#b6ff3c]/60 hover:text-[#b6ff3c]"
              >
                Skip [Esc]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
