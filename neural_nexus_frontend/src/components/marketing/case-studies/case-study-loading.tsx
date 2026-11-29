// src/components/marketing/case-studies/case-study-loading.tsx
import { SkeletonCard, SkeletonButton, Skeleton } from "@/components/ui/skeleton";

export function CaseStudyLoading() {
  return (
    <div className="space-y-8">
      {/* Search and Filter Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Skeleton height={40} className="w-full rounded-md" />
        <Skeleton height={40} className="w-full rounded-md" />
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>

      {/* Pagination Skeleton */}
      <div className="flex justify-center gap-2 py-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonButton key={index} size="default" />
        ))}
      </div>
    </div>
  );
}
