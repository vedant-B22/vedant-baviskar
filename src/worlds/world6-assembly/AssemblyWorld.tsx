"use client";

import React, { useEffect, useRef, useState } from "react";
import { Network, Sparkles, Users } from "lucide-react";
import { COMMUNITY_NODES } from "@/data/community";
import { useEasterEggs } from "@/shell/EasterEggContext";

export function AssemblyWorld() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -999, y: -999 });
  const [connectedCount, setConnectedCount] = useState(0);
  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-assembly");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const nodes = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (reduced ? 0 : 0.45),
      vy: (Math.random() - 0.5) * (reduced ? 0 : 0.45),
      r: 2 + Math.random() * 2,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      let linksToCursor = 0;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        // Node-to-node links
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - dist / 130) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Cursor-to-node links
        const cdist = Math.hypot(a.x - px, a.y - py);
        if (cdist < 170) {
          linksToCursor++;
          ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - cdist / 170) * 0.75})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(px, py);
          ctx.stroke();
        }

        ctx.fillStyle = cdist < 170 ? "#34d399" : "#60a5fa";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      setConnectedCount(linksToCursor);
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      id="world-assembly"
      aria-label="World 6: The Assembly — Community"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: -999, y: -999 };
      }}
      className="relative overflow-hidden bg-[#070d14] px-4 py-24 text-[#e6f1ff] sm:px-10 sm:py-32 lg:pr-44"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-emerald-500/20 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#34d399] uppercase">
              06 · The Assembly · Living Constellation
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Community & Leadership
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#93c5fd]">
              Move across the constellation to connect nodes. Active links near
              cursor:{" "}
              <span className="font-mono-world text-[#34d399]">
                {connectedCount}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-assembly")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#34d399]/60 bg-[#34d399]/15 text-[#34d399]"
                : "border-emerald-500/25 bg-black/40 text-[#60a5fa] hover:border-[#34d399]/60 hover:text-[#34d399]"
            }`}
            title="World 6 Relic"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{eggFound ? "Constellation Bound" : "Prime Node"}</span>
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {COMMUNITY_NODES.map((node) => (
            <article
              key={node.id}
              className="rounded-3xl border border-emerald-400/20 bg-[#0b1623]/80 p-6 backdrop-blur-md transition hover:border-[#34d399]/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-world text-xs text-[#34d399]">
                  <Network className="h-3.5 w-3.5" />
                  {node.role}
                </span>
                {node.status && (
                  <span className="rounded-full bg-[#34d399]/15 px-2.5 py-0.5 font-mono-world text-[11px] font-semibold text-[#34d399]">
                    {node.status}
                  </span>
                )}
              </div>
              <h3 className="mt-3 flex items-center gap-2 text-2xl font-bold">
                <Users className="h-5 w-5 text-[#60a5fa]" />
                {node.title}
              </h3>
              <p className="mt-1 font-mono-world text-[11px] text-[#60a5fa]">
                {node.period}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                {node.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {node.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono-world text-[10px] text-[#34d399]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
