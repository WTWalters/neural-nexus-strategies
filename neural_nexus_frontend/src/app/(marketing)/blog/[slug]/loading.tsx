// src/app/(marketing)/blog/[slug]/loading.tsx
import { SkeletonArticle, Skeleton, SkeletonText } from "@/components/ui/skeleton";

export default function BlogPostLoading() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Main Content */}
                <div className="flex-1">
                    {/* Featured Image Skeleton */}
                    <Skeleton className="aspect-video rounded-lg mb-8" />

                    {/* Content Skeleton */}
                    <div className="space-y-4">
                        <div className="flex gap-2">
                            <Skeleton width={96} height={16} />
                            <Skeleton width={16} height={16} />
                            <Skeleton width={128} height={16} />
                        </div>
                        <Skeleton height={32} width="75%" />
                        <Skeleton height={24} width="66%" />
                        <SkeletonText lines={6} />
                    </div>
                </div>

                {/* Sidebar Skeleton */}
                <div className="md:w-1/3">
                    <div className="space-y-4">
                        <Skeleton height={160} className="rounded-lg" />
                        <Skeleton height={240} className="rounded-lg" />
                    </div>
                </div>
            </div>
        </div>
    );
}
