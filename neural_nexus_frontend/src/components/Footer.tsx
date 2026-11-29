import Link from "next/link";
import { CONTACT_EMAIL, FOUNDERS, contactHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-12 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:px-8">
        <div>
          <p className="font-semibold uppercase tracking-[0.14em] text-white">Neural Nexus Strategies</p>
          <p className="mt-3">Sovereign Personal Intelligence.</p>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">Company</p>
          <p><Link href="/about" className="hover:text-white">About</Link></p>
          <p><a href={contactHref()} className="hover:text-white">{CONTACT_EMAIL}</a></p>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">Connect</p>
          {FOUNDERS.map((f) => (
            <p key={f.name}>
              <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn ({f.name.split(" ")[0]})
              </a>
            </p>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-slate-500 sm:px-8">
        © {new Date().getFullYear()} Neural Nexus Strategies. All rights reserved.
      </p>
    </footer>
  );
}
