"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy, Radio, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { BOOK_DATA } from "@/data/book";
import { useEasterEggs } from "@/shell/EasterEggContext";

export function SignalWorld() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [beamFired, setBeamFired] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    updateClock();
    const t = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(t);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const { discover, found } = useEasterEggs();
  const eggFound = found.includes("egg-signal");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBeamFired(true);
    const subject = encodeURIComponent(
      `[vedant.os Signal] Message from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setBeamFired(false), 3200);
  };

  return (
    <section
      id="world-signal"
      aria-label="World 8: The Signal Tower — Contact"
      className="relative overflow-hidden bg-[#04060c] px-4 py-24 text-[#f1f5f9] sm:px-10 sm:py-32 lg:pr-56"
    >
      {/* Quiet night sky starfield glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(56,189,248,0.12),transparent_55%)]"
      />

      {/* Light beam fired on submit */}
      {beamFired && (
        <motion.div
          initial={{ scaleY: 0, opacity: 0.9 }}
          animate={{ scaleY: 1, opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          style={{ transformOrigin: "bottom center" }}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-2 -translate-x-1/2 bg-gradient-to-t from-[#b6ff3c] via-[#38bdf8] to-transparent blur-[2px]"
        />
      )}

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono-world text-xs tracking-widest text-[#38bdf8] uppercase">
              08 · The Signal Tower · Open to Internships
            </p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Send a Signal
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#94a3b8]">
              Building something ambitious, hiring for an internship, or want to
              collaborate with Vesa Studios? Fire a beam.
            </p>
          </div>

          <button
            type="button"
            onClick={() => discover("egg-signal")}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-world text-xs transition ${
              eggFound
                ? "border-[#b6ff3c]/60 bg-[#b6ff3c]/15 text-[#b6ff3c]"
                : "border-white/15 bg-white/5 text-[#94a3b8] hover:border-[#38bdf8]/60 hover:text-[#38bdf8]"
            }`}
            title="World 8 Relic"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>{eggFound ? "Morse Ping Sent" : "Beacon Ping"}</span>
          </button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sig-name"
                  className="font-mono-world text-[11px] text-[#94a3b8] uppercase"
                >
                  Name
                </label>
                <input
                  id="sig-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#38bdf8] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="sig-email"
                  className="font-mono-world text-[11px] text-[#94a3b8] uppercase"
                >
                  Email
                </label>
                <input
                  id="sig-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#38bdf8] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="sig-msg"
                className="font-mono-world text-[11px] text-[#94a3b8] uppercase"
              >
                Transmission
              </label>
              <textarea
                id="sig-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project, role, or idea…"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#38bdf8] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#b6ff3c] px-5 py-2.5 text-xs font-semibold text-[#04060c] transition hover:brightness-110"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Fire Signal Beam</span>
              </button>
              {beamFired && (
                <span className="inline-flex items-center gap-1.5 font-mono-world text-xs text-[#b6ff3c]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Beam launched · Opening mail client
                </span>
              )}
            </div>
          </form>

          {/* All Links */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono-world text-xs tracking-wider text-[#38bdf8] uppercase">
                  Direct Channels
                </h3>
                {istTime && (
                  <span className="font-mono-world text-[11px] text-[#94a3b8]">
                    PUNE IST · {istTime}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 flex w-full items-center justify-between rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-4 py-2.5 font-mono-world text-xs text-[#e2e8f0] transition hover:bg-[#38bdf8]/20"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-[#b6ff3c]">
                    <Check className="h-3.5 w-3.5" /> Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#38bdf8]">
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </span>
                )}
              </button>
              <div className="mt-4 space-y-2.5">
                {PROFILE.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={
                      link.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm transition hover:border-[#38bdf8]/50"
                  >
                    <div>
                      <div className="font-semibold">{link.label}</div>
                      <div className="font-mono-world text-xs text-[#94a3b8]">
                        {link.handle}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" />
                  </a>
                ))}
                <a
                  href={BOOK_DATA.links.amazonBuy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm transition hover:border-amber-400/50"
                >
                  <div>
                    <div className="font-semibold">{BOOK_DATA.title}</div>
                    <div className="font-mono-world text-xs text-[#94a3b8]">
                      Amazon Paperback & E-book
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-amber-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6 font-mono-world text-xs text-[#64748b]">
          <span>© 2026 {PROFILE.name} · {PROFILE.bootId}</span>
          <span>press ⌘K / Ctrl+K to navigate worlds</span>
        </footer>
      </div>
    </section>
  );
}
