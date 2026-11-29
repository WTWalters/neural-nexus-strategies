// src/components/marketing/home/enhanced-features-section.tsx

"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { scaleOnHover, staggerContainer, staggerItem } from "@/lib/animations";

interface FeatureCardProps {
  title: string;
  description: string;
  insight: string;
  href: string;
}

const FeatureCard = ({
  title,
  description,
  insight,
  href,
}: FeatureCardProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      {...scaleOnHover}
      className="h-full"
    >
      <Card className="bg-white transition-all duration-300 hover:shadow-lg h-full group">
        <CardContent className="p-6 flex flex-col h-full">
          {/* Content container with flex-grow to push button to bottom */}
          <div className="flex-grow">
            <h3 className="text-xl font-semibold text-primary-600 mb-3">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <div className="border-t border-gray-100 pt-4">
              <div className="text-sm text-gray-800 font-medium mb-2">
                Latest Insight:
              </div>
              <p className="text-sm text-gray-600">{insight}</p>
            </div>
          </div>

          {/* Button container with consistent top margin */}
          <div className="mt-8">
            <Button className="w-full" asChild>
              <Link href={href} className="inline-flex items-center justify-center">
                Learn More
                <motion.div
                  className="ml-2"
                  animate={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function EnhancedFeaturesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const features = [
    {
      title: "Fractional CDO Services",
      description:
        "Expert data leadership without the cost of a full-time executive.",
      insight:
        "Organizations with fractional CDOs see 40% faster implementation of data initiatives",
      href: "/services/fractional-cdo",
    },
    {
      title: "Data Strategy Consulting",
      description:
        "Comprehensive data strategy development and implementation.",
      insight:
        "A well-defined data strategy can reduce operational costs by up to 25%",
      href: "/services/data-strategy",
    },
    {
      title: "AI Readiness",
      description: "Prepare your organization for successful AI adoption.",
      insight:
        "Companies with AI readiness assessments are 3x more likely to succeed in AI implementation",
      href: "/services/ai-readiness",
    },
  ];

  return (
    <motion.section 
      ref={ref}
      className="py-16 bg-gray-50"
      variants={staggerContainer}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={staggerItem}
              transition={{ delay: index * 0.1 }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
