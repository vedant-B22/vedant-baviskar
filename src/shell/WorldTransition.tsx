"use client";

import React from "react";

interface WorldTransitionProps {
  fromBg: string;
  toBg: string;
  accent: string;
  label: string;
}

export function WorldTransition({
  fromBg,
  toBg,
  accent,
  label,
}: WorldTransitionProps) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-24 items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(to bottom, ${fromBg}, ${toBg})`,
      }}
    >
      <div
        className="h-px w-full max-w-4xl opacity-40"
        style={{
          background: `linear-gradient(to right, transparent, ${accent}, transparent)`,
        }}
      />
      <span
        className="font-mono-world absolute rounded-full border px-3 py-0.5 text-[10px] tracking-widest uppercase backdrop-blur-sm"
        style={{
          borderColor: `${accent}55`,
          color: accent,
          backgroundColor: `${toBg}cc`,
        }}
      >
        {label}
      </span>
    </div>
  );
}
