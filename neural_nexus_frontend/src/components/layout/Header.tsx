// Path: neural_nexus_frontend/src/components/layout/Header.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="container mx-auto px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Logo width={40} height={40} showAnimation={true} />
            <span className="text-lg font-bold text-gray-900">Neural Nexus Strategies</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/services"
              className={`text-gray-600 hover:text-teal-600 font-medium transition-colors ${
                pathname.startsWith('/services') ? 'text-teal-600' : ''
              }`}
            >
              Services
            </Link>
            <Link
              href="/about"
              className={`text-gray-600 hover:text-teal-600 font-medium transition-colors ${
                pathname === '/about' ? 'text-teal-600' : ''
              }`}
            >
              About
            </Link>
            <Link
              href="/insights"
              className={`text-gray-600 hover:text-teal-600 font-medium transition-colors ${
                pathname.startsWith('/insights') ? 'text-teal-600' : ''
              }`}
            >
              Insights
            </Link>
            <Link
              href="/contact"
              className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-5 py-2.5 rounded transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button - placeholder for future mobile menu */}
          <div className="lg:hidden">
            <button
              className="p-2 text-gray-600 hover:text-teal-600 transition-colors"
              aria-label="Open mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}