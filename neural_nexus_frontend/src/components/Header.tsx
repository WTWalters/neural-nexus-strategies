import Link from "next/link";
import { Logo } from "./Logo";
import { contactHref } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={32} className="ring-1 ring-white/15" />
          <span className="hidden text-sm font-semibold uppercase tracking-[0.14em] text-white sm:inline">
            Neural Nexus Strategies
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-sm sm:gap-8">
          <Link href="/#mnemis" className="text-slate-300 transition-colors hover:text-white">
            Mnemis
          </Link>
          <Link href="/about" className="text-slate-300 transition-colors hover:text-white">
            About
          </Link>
          <a
            href={contactHref()}
            className="rounded bg-accent-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
