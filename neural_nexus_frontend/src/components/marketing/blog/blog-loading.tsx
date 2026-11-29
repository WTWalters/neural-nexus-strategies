// src/components/marketing/blog/blog-loading.tsx

import { SkeletonCard, SkeletonButton, Skeleton } from "@/components/ui/skeleton";

export function BlogLoading() {
    return (
        <div className="space-y-8">
            {/* Search Skeleton */}
            <Skeleton height={40} className="w-full rounded-md" />

            {/* Posts Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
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
