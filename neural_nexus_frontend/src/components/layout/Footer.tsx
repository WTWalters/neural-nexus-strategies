// Path: neural_nexus_frontend/src/components/layout/Footer.tsx
"use client";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-white font-bold text-lg">
              Neural Nexus Strategies
            </Link>
            <p className="text-gray-400 mt-4 text-sm">
              Data readiness for AI success.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-gray-400 mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/fractional-cdo"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Fractional CDO
                </Link>
              </li>
              <li>
                <Link
                  href="/services/data-strategy"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Data Strategy
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-readiness"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  AI Readiness
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-gray-400 mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-gray-300 hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-gray-400 mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.linkedin.com/in/whitwalters/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  LinkedIn (Whit)
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/jaywswartz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  LinkedIn (Jay)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-sm">
            © 2026 Neural Nexus Strategies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}