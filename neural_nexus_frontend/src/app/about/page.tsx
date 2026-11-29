import type { Metadata } from "next";
import { FOUNDERS, contactHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Neural Nexus Strategies builds Sovereign Personal Intelligence: private, client-owned AI.",
};

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-8 sm:py-32">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-500">About</p>
      <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">Built by AI experts and architects.</h1>
      <div className="mt-8 space-y-5 text-lg text-slate-300">
        <p>
          Neural Nexus Strategies builds Sovereign Personal Intelligence: AI that runs on hardware you own, retains
          what matters to you, and is governed by rules you can read and audit.
        </p>
        <p>
          Mnemis began as one AI inventor&apos;s system for personal experimentation and daily use. It was then
          hardened for clients who cannot afford to put their most sensitive knowledge on someone else&apos;s
          servers.
        </p>
        <p className="text-base text-slate-400">
          Our background spans healthcare, finance, and knowledge infrastructure. We build on open, auditable W3C
          standards and a native Apple Silicon stack, with security designed in from day one.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        {FOUNDERS.map((f) => (
          <a
            key={f.name}
            href={f.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/10 p-6 transition-colors hover:border-accent-600"
          >
            <p className="text-lg font-semibold text-white">{f.name}</p>
            <p className="mt-1 text-sm text-slate-400">{f.role}</p>
            <p className="mt-4 text-sm text-accent-500">LinkedIn →</p>
          </a>
        ))}
      </div>

      <a
        href={contactHref()}
        className="mt-16 inline-block rounded bg-accent-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
      >
        Start a private conversation
      </a>
    </section>
  );
}
