"use client";

import React from "react";
import { ArrowUpRight, Download, Mail, Printer } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { ARENAS } from "@/data/arenas";
import { BOOK_DATA } from "@/data/book";
import { COMMUNITY_NODES } from "@/data/community";
import { CERTIFICATES, TECH_STACK } from "@/data/certificates";

export function RecruiterMode({ onExit }: { onExit: () => void }) {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <main className="min-h-screen bg-[#fafafa] px-4 pt-20 pb-20 text-[#111827] sm:px-8">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Header */}
        <section className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-world text-xs tracking-wider text-gray-500 uppercase">
              {PROFILE.location} · {PROFILE.availability}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
              {PROFILE.bio}
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2 text-xs font-medium text-white transition hover:bg-gray-800"
            >
              <Download className="h-3.5 w-3.5" />
              Save Résumé (PDF)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Explore Worlds
            </button>
          </div>
        </section>

        {/* Quick Links & Education */}
        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
              Education & Experience
            </h2>
            <div className="mt-3 space-y-3 text-sm">
              <div>
                <div className="font-semibold">
                  {PROFILE.education.institution}
                </div>
                <div className="text-gray-600">{PROFILE.education.school}</div>
              </div>
              <div>
                <div className="font-semibold">
                  {PROFILE.agency.name} — {PROFILE.agency.role}
                </div>
                <div className="text-gray-600">{PROFILE.agency.summary}</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
              Direct Links
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {PROFILE.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-gray-800 hover:bg-gray-100"
                >
                  {link.label === "Email" && <Mail className="h-3 w-3" />}
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 text-gray-400" />
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {TECH_STACK.map((t) => (
                <span
                  key={t}
                  className="rounded bg-gray-100 px-2 py-0.5 font-mono-world text-[11px] text-gray-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Builds */}
        <section>
          <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Key Builds
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {featuredProjects.map((p) => (
              <article
                key={p.id}
                className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-world text-[11px] text-gray-500">
                      {p.eyebrow}
                    </span>
                    {p.score && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono-world text-[11px] font-semibold text-emerald-700">
                        {p.score}
                      </span>
                    )}
                    {p.status && (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 font-mono-world text-[11px] font-semibold text-amber-700">
                        {p.status}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                    {p.built}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
                  <div className="flex flex-wrap gap-1">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded bg-gray-100 px-1.5 py-0.5 font-mono-world text-[10px] text-gray-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 text-xs font-medium">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        Live ↗
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 hover:underline"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Remaining projects compact list */}
          <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
            <div className="font-mono-world text-xs font-semibold text-gray-500 uppercase">
              Additional Repositories & Client Work ({otherProjects.length})
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {otherProjects.map((p) => (
                <a
                  key={p.id}
                  href={p.liveUrl || p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs hover:bg-gray-50"
                >
                  <span>
                    <strong className="font-medium text-gray-900">
                      {p.title}
                    </strong>{" "}
                    <span className="text-gray-500">— {p.built}</span>
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathons & Community */}
        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
              Hackathons & Arenas
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs">
              {ARENAS.map((a) => (
                <li key={a.id}>
                  <span className="font-semibold text-gray-900">{a.title}</span>{" "}
                  <span className="text-gray-500">({a.result})</span> —{" "}
                  <span className="text-gray-600">{a.summary}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Publication
              </h2>
              <p className="mt-2 text-sm font-semibold">{BOOK_DATA.title}</p>
              <p className="mt-1 text-xs text-gray-600">
                {BOOK_DATA.subtitle} · {BOOK_DATA.formats}
              </p>
              <div className="mt-2 flex gap-3 text-xs font-medium text-blue-600">
                <a
                  href={BOOK_DATA.links.amazonBuy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Amazon ↗
                </a>
                <a
                  href={BOOK_DATA.links.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Book Site ↗
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Community
              </h2>
              <ul className="mt-2 space-y-2 text-xs">
                {COMMUNITY_NODES.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-gray-900">
                      {c.title}
                    </span>{" "}
                    — {c.role}{" "}
                    {c.status && (
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono-world text-[10px] text-emerald-700">
                        {c.status}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-mono-world text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Certifications ({CERTIFICATES.length})
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {CERTIFICATES.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between border-b border-gray-100 py-1.5 text-xs last:border-0"
              >
                <span className="font-medium text-gray-900">{c.title}</span>
                <span className="font-mono-world text-[11px] text-gray-500">
                  {c.issuer} · {c.date}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
