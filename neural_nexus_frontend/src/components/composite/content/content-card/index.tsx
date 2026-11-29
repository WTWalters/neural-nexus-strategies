// Path: src/components/composite/content/content-card/index.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { SkeletonCard } from "@/components/ui/skeleton";
import type { ContentCardProps, CardAspectRatio } from "./types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { scaleOnHover } from "@/lib/animations";

const aspectRatioClasses: Record<CardAspectRatio, string> = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[2/1]",
};

const variantClasses = {
  default: "bg-card",
  bordered: "border-2",
  elevated: "shadow-lg hover:shadow-xl transition-shadow",
};

export const ContentCard = ({
  title,
  description,
  image,
  actions,
  href,
  variant = "default",
  isLoading,
  footer,
  hover = true,
  onClick,
  className,
  children,
  ...props
}: ContentCardProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  // Show skeleton when loading
  if (isLoading) {
    return <SkeletonCard className={className} />;
  }

  const content = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      {...(hover && !isLoading ? scaleOnHover : {})}
    >
      <Card
        className={cn(
          "overflow-hidden transition-all duration-300",
          variantClasses[variant],
          hover && "hover:border-border/80 hover:shadow-lg",
          className,
        )}
        {...props}
      >
      {image && (
        <div
          className={cn(
            "relative overflow-hidden",
            // Access aspectRatio from the image prop
            aspectRatioClasses[image.aspectRatio || "video"], // Added fallback to 'video'
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-6">
        <h3 className="text-lg font-semibold leading-tight tracking-tight">
          {title}
        </h3>

        {description && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
            {description}
          </p>
        )}

        {children && <div className="mt-4">{children}</div>}

        {actions && (
          <div className="mt-6 flex items-center gap-4">{actions}</div>
        )}
      </div>

      {footer && <div className="border-t p-4 bg-muted/50">{footer}</div>}
    </Card>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className="block">
        {content}
      </Link>
    );
  }

  return <div onClick={onClick}>{content}</div>;
};

export default ContentCard;
