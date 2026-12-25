"use client";

import React, { useEffect, useState } from "react";
import { WORLDS, type WorldId } from "@/data/worlds";

export function CustomCursor({
  activeWorld,
  disabled,
}: {
  activeWorld: WorldId;
  disabled: boolean;
}) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (disabled) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [disabled]);

  if (!visible || disabled) return null;

  const meta = WORLDS.find((w) => w.id === activeWorld) ?? WORLDS[0];

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 left-0 z-[120] hidden lg:block"
      style={{
        transform: `translate3d(${pos.x - 12}px, ${pos.y - 12}px, 0)`,
        transition: "transform 45ms linear",
      }}
    >
      <div
        className="h-6 w-6 rounded-full border transition-colors duration-300"
        style={{
          borderColor: meta.palette.accent,
          boxShadow: `0 0 12px ${meta.palette.accent}55`,
        }}
      />
    </div>
  );
}
