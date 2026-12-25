"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Flower2,
  MapPin,
  RotateCw,
  Star,
} from "lucide-react";
import { BOOK_DATA } from "@/data/book";
import { useEasterEggs } from "@/shell/EasterEggContext";
import { BookCanvas } from "./BookCanvas";

export function GoldenHourWorld({
  webglSupported,
}: {
  webglSupported: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-golden-hour");

  return (
    <section
      id="world-golden-hour"
      aria-label="World 5: Golden Hour — The Summer of Seventeen"
      className="relative overflow-hidden bg-[#f6efe2] px-4 py-24 text-[#2b1e16] sm:px-10 sm:py-28 lg:pr-28"
    >
      {/* Warm sunlight radial glow + film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_22%,rgba(245,158,11,0.22),transparent_52%),radial-gradient(circle_at_15%_85%,rgba(217,119,6,0.14),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2b1e16]/15 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#b45309] uppercase">
              05 · Golden Hour · {BOOK_DATA.formats}
            </p>
            <h2 className="font-serif-world mt-2 text-4xl font-semibold tracking-tight sm:text-6xl">
              {BOOK_DATA.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#6b4f3b] sm:text-base">
              {BOOK_DATA.subtitle}. Drag to rotate the paperback in 3D, or open
              the cover and follow the six stops along the summer road.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-golden-hour")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#b45309]/50 bg-[#b45309]/15 text-[#92400e]"
                : "border-[#2b1e16]/15 bg-white/50 text-[#785c48] hover:border-[#b45309]/40"
            }`}
            title="World 5 Relic"
          >
            <Flower2 className="h-3.5 w-3.5" />
            <span>
              {eggFound ? "Pressed Wildflower Found" : "Pressed Wildflower"}
            </span>
          </button>
        </div>

        {/* Main 3D Book + Summer Road Chapters */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* 3D Book Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-[#2b1e16]/10 bg-[radial-gradient(circle_at_center,#fffaf0_0%,#efe3ce_100%)] shadow-inner sm:h-[500px]">
              {webglSupported ? (
                <BookCanvas isOpen={isOpen} />
              ) : (
                <div className="flex h-full items-center justify-center p-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={BOOK_DATA.covers.front}
                    alt="The Summer of Seventeen book cover"
                    className="h-full max-h-[380px] rounded-lg object-contain shadow-xl"
                  />
                </div>
              )}

              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2b1e16]/80 px-3 py-1 font-mono-world text-[11px] text-[#f6efe2] backdrop-blur-sm">
                  <RotateCw className="h-3 w-3" />
                  Drag to rotate
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#d97706] px-4 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-[#b45309]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{isOpen ? "Close Cover" : "Open Book"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Summer Road Chapters + CTAs */}
          <div className="space-y-8 lg:col-span-6">
            <div>
              <h3 className="font-mono-world text-xs tracking-widest text-[#b45309] uppercase">
                Places Along the Summer Road
              </h3>
              <ol className="mt-4 space-y-2.5">
                {BOOK_DATA.chapters.map((ch, idx) => {
                  const selected = idx === activeChapter;
                  return (
                    <li key={ch.number}>
                      <button
                        type="button"
                        onClick={() => setActiveChapter(idx)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                          selected
                            ? "border-[#b45309]/50 bg-white/85 shadow-sm"
                            : "border-[#2b1e16]/10 bg-white/40 hover:bg-white/65"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono-world text-xs text-[#b45309]">
                            {ch.number}
                          </span>
                          <span className="font-serif-world text-xl font-semibold">
                            {ch.title}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono-world text-[11px] text-[#785c48]">
                          <MapPin className="h-3 w-3 text-[#d97706]" />
                          {ch.mile}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BOOK_DATA.links.amazonBuy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2b1e16] px-5 py-3 text-xs font-semibold text-[#f6efe2] transition hover:bg-[#433024]"
              >
                <span>Buy on Amazon</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={BOOK_DATA.links.amazonReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2b1e16]/25 bg-white/70 px-5 py-3 text-xs font-semibold text-[#2b1e16] transition hover:bg-white"
              >
                <Star className="h-3.5 w-3.5 text-[#d97706]" />
                <span>Leave an Amazon Review</span>
              </a>
              <a
                href={BOOK_DATA.links.site}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2b1e16]/15 px-4 py-3 text-xs font-medium text-[#6b4f3b] transition hover:bg-white/60"
              >
                <span>Book Website</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
