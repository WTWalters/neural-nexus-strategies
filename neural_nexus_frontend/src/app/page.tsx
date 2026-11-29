import { contactHref } from "@/lib/site";

const RISKS = [
  ["Your data trains their models", "Prompts and documents become someone else's training corpus."],
  ["Your queries are logged", "Usage is recorded, profiled, and monetized."],
  ["Your access can change overnight", "Revoked, rate-limited, or repriced without notice."],
  ["Compliance is a policy, not architecture", "Confidentiality depends on promises, not structure."],
];

const PILLARS = [
  ["Runs on your hardware", "Local inference on Apple Silicon. Nothing leaves your environment."],
  ["Learns and retains your context", "Your patterns, your data, your history, accumulated for you alone."],
  ["Governed by your rules", "Formal, auditable governance that you define and can inspect."],
  ["Portable as your needs evolve", "Moves across devices and generations of hardware with full continuity."],
  ["Confidential by architecture", "Privacy built into the structure, not the terms of service."],
];

const STACK = [
  "Mnemis: a persistent intelligence identity",
  "Governed knowledge graph: SHACL rules and a full audit trail",
  "Local inference: Metal GPU and Apple Neural Engine",
  "Your hardware: Mac mini, Mac Studio, or Mac Pro",
];

const SEGMENTS = [
  {
    title: "Individuals & Families",
    points: [
      "Privacy-first financial, legal, and personal intelligence",
      "Multi-generational knowledge retention",
      "Estate, land, and investment domain coverage",
      "White-glove deployment on personal hardware",
    ],
  },
  {
    title: "High-Value Small Businesses",
    points: [
      "Competitive intelligence without cloud exposure",
      "Regulated-industry compliance by architecture",
      "Proprietary process and client knowledge retention",
    ],
  },
  {
    title: "Teams & Coordinated Groups",
    points: [
      "A shared governed graph with individual access boundaries",
      "Research, project, and decision coordination",
      "No platform provider in the room",
    ],
  },
];

const DOMAINS = [
  ["Land & Natural Landscape", "Parcels, terrain, ecology, regulation. Land has a long memory; most software doesn't."],
  ["Financial & Market", "Your positions, your thesis, your rules: retained, auditable, never on a shared service."],
  ["Directed Research", "Standing questions tracked over time, with evidence and provenance instead of documents."],
  ["Custom Domain Builds", "Purpose-built for your world."],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-500">{children}</p>;
}

function Section({ id, children, tint = false }: { id?: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section id={id} className={`border-t border-white/5 py-20 sm:py-28 ${tint ? "bg-navy-950" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-8">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-24 sm:px-8 sm:pt-32">
        <Eyebrow>Sovereign Personal Intelligence</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-4xl font-semibold text-white sm:text-6xl">
          Your Knowledge. Your Rules. Your Way.
        </h1>
        <p className="mt-8 max-w-prose text-lg text-slate-300">
          Private, locally run AI that you own outright. Mnemis lives on your hardware, learns your world, and
          answers to the governance you define, not to a platform&apos;s terms of service.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={contactHref()}
            className="rounded bg-accent-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Start a private conversation
          </a>
          <a
            href="#mnemis"
            className="rounded border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-white/40"
          >
            How it works
          </a>
        </div>
      </section>

      {/* Problem */}
      <Section tint>
        <Eyebrow>The problem</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
          When intelligence is rented, every safeguard is a promise, and every term can change.
        </h2>
        <p className="mt-6 max-w-prose text-slate-400">
          The major AI platforms have each changed pricing, terms, and capabilities unilaterally, with outages along
          the way. For your most sensitive decisions, that is not a foundation.
        </p>
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2">
          {RISKS.map(([t, d]) => (
            <div key={t} className="bg-navy-950 p-6">
              <h3 className="font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Mnemis */}
      <Section id="mnemis">
        <Eyebrow>Mnemis</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
          What if your intelligence worked for you?
        </h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <ul className="space-y-6">
            {PILLARS.map(([t, d]) => (
              <li key={t} className="border-l-2 border-accent-600 pl-5">
                <h3 className="font-semibold text-white">{t}</h3>
                <p className="mt-1 text-sm text-slate-400">{d}</p>
              </li>
            ))}
          </ul>
          <div>
            <p className="text-sm font-semibold text-slate-400">Every layer of the stack is owned by you.</p>
            <ol className="mt-4 space-y-2">
              {STACK.map((layer, i) => (
                <li
                  key={layer}
                  className={`rounded px-5 py-4 text-sm ${
                    i === 0 ? "bg-accent-600 font-semibold text-white" : "bg-navy-800 text-slate-200"
                  }`}
                >
                  {layer}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm italic text-slate-400">
              &ldquo;Most AI systems have no formal model of what they know, or how they know it. Mnemis
              does.&rdquo;
            </p>
          </div>
        </div>
      </Section>

      {/* Who it's for */}
      <Section tint>
        <Eyebrow>Who it&apos;s for</Eyebrow>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Three segments, one platform.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SEGMENTS.map((s) => (
            <div key={s.title} className="rounded-lg border border-white/10 p-6">
              <h3 className="font-semibold text-white">{s.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-accent-500">—</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Domains */}
      <Section>
        <Eyebrow>Domains</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
          Your intelligence, your domains.
        </h2>
        <p className="mt-6 max-w-prose text-slate-400">
          One governed substrate: knowledge in one domain can inform another, within rules you define. Start with
          what you need.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {DOMAINS.map(([t, d]) => (
            <div key={t} className="rounded-lg bg-navy-800 p-6">
              <h3 className="font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why now */}
      <Section tint>
        <Eyebrow>Why now</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
          None of this was buildable three years ago.
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            ["Hardware", "Apple Silicon delivers frontier-class inference on a desk, which required a data-center rack in 2020."],
            ["Models", "Open-weight models provide capable local inference with clean licenses and no cloud dependency."],
            ["Standards", "W3C knowledge-graph and SHACL governance are production-grade."],
          ].map(([t, d]) => (
            <div key={t}>
              <h3 className="font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Invitation */}
      <Section id="contact">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>The invitation</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Own Your Intelligence.</h2>
          <p className="mt-6 text-lg text-slate-300">
            Every other AI offering asks you to trust a platform. Mnemis invites you to own one.
          </p>
          <ul className="mx-auto mt-8 max-w-md space-y-2 text-left text-sm text-slate-400">
            <li>— Pilot program: limited early access for qualified clients</li>
            <li>— Choose your first domain: Land, Finance, Research, or your own</li>
            <li>— Hardware advisory: we recommend and configure your sovereign stack</li>
          </ul>
          <a
            href={contactHref()}
            className="mt-10 inline-block rounded bg-accent-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Start a private conversation
          </a>
        </div>
      </Section>
    </>
  );
}
