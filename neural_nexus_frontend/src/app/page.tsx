// Path: neural_nexus_frontend/src/app/page.tsx
import { Suspense } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";

// Dynamic imports for client components
const NeuralHero = dynamic(
  () => import("@/components/marketing/home/NeuralHero"),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-screen bg-gray-900" />,
  },
);


const FounderSpotlight = dynamic(
  () => import("@/components/marketing/home/FounderSpotlight"),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-96 bg-white" />,
  },
);

// Below-the-fold components with lazy loading

const NewsletterBanner = dynamic(
  () => import("@/components/marketing/newsletter/NewsletterBanner"),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-32 bg-primary-50" />,
  },
);

const FeaturedInsight = dynamic(
  () => import("@/components/marketing/home/featured-insight"),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-48 bg-gray-100" />,
  },
);

const ServicesOverview = dynamic(
  () => import("@/components/marketing/home/ServicesOverview"),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-96 bg-gray-50" />,
  },
);

// Heavy component - lazy load with intersection observer
const CTASection = dynamic(
  () => import("@/components/marketing/home/CTASection"),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-32 bg-gray-900" />,
  },
);


export const metadata: Metadata = {
  title: "Neural Nexus Strategies | Data Readiness for AI Success",
  description:
    "Most AI initiatives fail because the data isn't ready. We help organizations assess their data foundation, fix what's broken, and build the infrastructure AI requires.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://neuralnexusstrategies.ai",
    siteName: "Neural Nexus Strategies",
    title: "Data Readiness for AI Success | Neural Nexus Strategies",
    description:
      "AI doesn't work without data. We help organizations build the foundation that makes AI actually deliver.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Readiness for AI Success",
    description:
      "AI doesn't work without data. We help organizations build the foundation that makes AI actually deliver.",
  },
  alternates: {
    canonical: "https://neuralnexusstrategies.ai",
  },
};

// Force dynamic rendering for fresh content
export const fetchCache = "force-dynamic";

const schemaData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Neural Nexus Strategies",
    url: "https://neuralnexusstrategies.ai",
    description:
      "Expert data leadership and AI innovation consulting for forward-thinking enterprises.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      availableLanguage: ["English"],
    },
  },
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Neural Nexus Strategies",
    url: "https://neuralnexusstrategies.ai",
  },
};

// Performance monitoring component (client-side only)
const PerformanceMonitor = dynamic(
  () => import("@/components/dev/PerformanceMonitor"),
  {
    ssr: false,
    loading: () => null,
  },
);

export default function Home() {
  return (
    <>
      <Script
        id="schema-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData.organization),
        }}
      />
      <Script
        id="schema-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData.website),
        }}
      />
      <main>
        {/* Hero Section */}
        <section id="hero">
          <Suspense
            fallback={<div className="animate-pulse h-screen bg-gray-900" />}
          >
            <NeuralHero />
          </Suspense>
        </section>

        {/* Services Section */}
        <section id="services">
          <Suspense
            fallback={<div className="animate-pulse h-96 bg-gray-50" />}
          >
            <ServicesOverview />
          </Suspense>
        </section>

        {/* Founder Spotlight */}
        <section id="about">
          <Suspense
            fallback={<div className="animate-pulse h-96 bg-white" />}
          >
            <FounderSpotlight />
          </Suspense>
        </section>

        {/* CTA Section */}
        <Suspense
          fallback={<div className="animate-pulse h-32 bg-gray-900" />}
        >
          <CTASection />
        </Suspense>

        {/* Performance monitoring in development */}
        <PerformanceMonitor />
      </main>
    </>
  );
}
