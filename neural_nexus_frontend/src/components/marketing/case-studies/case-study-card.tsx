// src/components/marketing/case-studies/case-study-card.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CaseStudy } from "@/lib/api/case-studies";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { trackCaseStudyEvent } from "./case-study-analytics";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { scaleOnHover } from "@/lib/animations";

interface CaseStudyMetrics {
  primary: { value: string; label: string; }
  secondary?: { value: string; label: string; }
}

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  featured?: boolean;
  loading?: boolean;
}

// Loading skeleton component
function CaseStudyCardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex flex-col bg-white rounded-lg shadow-sm overflow-hidden animate-pulse",
        featured && "md:col-span-2 lg:col-span-3",
      )}
    >
      {/* Image skeleton */}
      <div className="relative aspect-video bg-gray-200"></div>

      {/* Content skeleton */}
      <div className="flex flex-col p-6">
        {/* Industry badge skeleton */}
        <div className="absolute top-4 right-4 w-16 h-6 bg-gray-200 rounded-full"></div>
        
        {/* Industry & Client skeleton */}
        <div className="flex items-center mb-3">
          <div className="w-20 h-4 bg-gray-200 rounded"></div>
          <div className="mx-2 w-1 h-4 bg-gray-200 rounded"></div>
          <div className="w-24 h-4 bg-gray-200 rounded"></div>
        </div>

        {/* Title skeleton */}
        <div className="w-full h-6 bg-gray-200 rounded mb-2"></div>
        <div className="w-3/4 h-6 bg-gray-200 rounded mb-4"></div>

        {/* Excerpt skeleton */}
        <div className="space-y-2 mb-4">
          <div className="w-full h-4 bg-gray-200 rounded"></div>
          <div className="w-full h-4 bg-gray-200 rounded"></div>
          <div className="w-2/3 h-4 bg-gray-200 rounded"></div>
        </div>

        {/* Metrics skeleton */}
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <div className="w-16 h-8 bg-gray-200 rounded mb-1"></div>
          <div className="w-24 h-4 bg-gray-200 rounded"></div>
        </div>

        {/* CTA skeleton */}
        <div className="w-32 h-4 bg-gray-200 rounded"></div>
      </div>
    </article>
  );
}

export { CaseStudyCardSkeleton };

export function CaseStudyCard({
  caseStudy,
  featured = false,
  loading = false,
}: CaseStudyCardProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  // Show loading skeleton
  if (loading) {
    return <CaseStudyCardSkeleton featured={featured} />;
  }

  const handleClick = () => {
    trackCaseStudyEvent({
      action: "click",
      label: caseStudy.title,
      metadata: {
        category: "case_study",
        id: caseStudy.id,
        industry: caseStudy.industry,
        featured,
      },
    });
  };

  // Extract metrics from results
  const extractMetrics = (results: Record<string, any>): CaseStudyMetrics | null => {
    if (!results || Object.keys(results).length === 0) return null;

    const entries = Object.entries(results);
    if (entries.length === 0) return null;

    // Get the first metric as primary
    const [primaryKey, primaryValue] = entries[0];
    const primary = {
      value: typeof primaryValue === 'string' ? primaryValue : String(primaryValue),
      label: primaryKey.replace(/_/g, ' ')
    };

    // Get second metric as secondary if available
    let secondary;
    if (entries.length > 1) {
      const [secondaryKey, secondaryValue] = entries[1];
      secondary = {
        value: typeof secondaryValue === 'string' ? secondaryValue : String(secondaryValue),
        label: secondaryKey.replace(/_/g, ' ')
      };
    }

    return { primary, secondary };
  };

  // Get company type badge from industry
  const getCompanyTypeBadge = (industry: string): string => {
    const industryMap: Record<string, string> = {
      'Technology': 'SaaS',
      'Healthcare': 'HealthTech',
      'Finance': 'FinTech',
      'Financial Services': 'FinTech',
      'Banking': 'FinTech',
      'Insurance': 'InsurTech',
      'Retail': 'E-commerce',
      'Manufacturing': 'Industrial',
      'Education': 'EdTech',
      'Real Estate': 'PropTech',
      'Transportation': 'Logistics',
      'Energy': 'EnergyTech',
      'Telecommunications': 'TelecomTech'
    };

    return industryMap[industry] || industry;
  };

  const metrics = extractMetrics(caseStudy.results);
  const companyType = getCompanyTypeBadge(caseStudy.industry);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      {...scaleOnHover}
      className={cn(
        "group relative flex flex-col bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100",
        featured && "md:col-span-2 lg:col-span-3",
      )}
    >
      {/* Company Type Badge */}
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 border border-primary-200">
          {companyType}
        </span>
      </div>

      {/* Image Section */}
      {caseStudy.featured_image && !hasImageError && (
        <Link
          href={`/case-studies/${caseStudy.slug}`}
          className="relative aspect-video overflow-hidden"
          onClick={handleClick}
        >
          <Image
            src={caseStudy.featured_image}
            alt={caseStudy.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            onError={() => setHasImageError(true)}
          />
        </Link>
      )}

      {/* Content Section */}
      <div className="flex flex-col p-6">
        {/* Industry & Client */}
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <span className="text-primary-600 font-medium">
            {caseStudy.industry}
          </span>
          <span className="mx-2">•</span>
          <span>{caseStudy.client_name}</span>
        </div>

        {/* Title */}
        <Link
          href={`/case-studies/${caseStudy.slug}`}
          className="group/title"
          onClick={handleClick}
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover/title:text-primary-600 transition-colors line-clamp-2">
            {caseStudy.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
          {caseStudy.excerpt || caseStudy.challenge.split("\n")[0]}
        </p>

        {/* Metrics Section - Now prominently displayed for all cards */}
        {metrics && (
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 p-4 rounded-lg mb-4 border border-primary-100">
            <div className="flex items-center justify-between">
              {/* Primary Metric */}
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 mb-1">
                  {metrics.primary.value}
                </div>
                <div className="text-xs text-gray-600 uppercase tracking-wide font-medium">
                  {metrics.primary.label}
                </div>
              </div>
              
              {/* Secondary Metric (if available) */}
              {metrics.secondary && (
                <>
                  <div className="w-px h-12 bg-primary-200 mx-3"></div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-700 mb-1">
                      {metrics.secondary.value}
                    </div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">
                      {metrics.secondary.label}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Featured Results Preview - Only for featured cards */}
        {featured && caseStudy.results && Object.keys(caseStudy.results).length > 2 && (
          <div className="grid grid-cols-2 gap-3 mb-4">
            {Object.entries(caseStudy.results)
              .slice(2, 4)
              .map(([key, value]) => {
                const displayValue = typeof value === 'string' ? value : String(value);
                return (
                  <div key={key} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{key.replace(/_/g, ' ')}</p>
                    <p className="font-semibold text-sm text-gray-900">{displayValue}</p>
                  </div>
                );
              })}
          </div>
        )}

        {/* Enhanced Call to Action */}
        <div className="mt-auto pt-4">
          <Link
            href={`/case-studies/${caseStudy.slug}`}
            className="group/cta inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
            onClick={handleClick}
          >
            <span>See How We Did It</span>
            <motion.svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              animate={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </motion.svg>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
