// Path: neural_nexus_frontend/src/components/ui/logo.tsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface LogoProps {
  width?: number;
  height?: number;
  showAnimation?: boolean;
  className?: string;
}

export function Logo({
  width = 40,
  height = 40,
  showAnimation = true,
  className = "",
}: LogoProps) {
  const pathname = usePathname();
  const [key, setKey] = useState<number>(0);
  
  // Reset animation when path changes
  useEffect(() => {
    if (showAnimation) {
      setKey(prev => prev + 1);
    }
  }, [pathname, showAnimation]);

  // Load animation CSS if animation is enabled
  useEffect(() => {
    if (showAnimation) {
      // Check if the CSS is already loaded
      const existingLink = document.querySelector('link[href="/assets/logo-animation.css"]');
      
      if (!existingLink) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "/assets/logo-animation.css";
        document.head.appendChild(link);
        
        return () => {
          // Only remove if this component added it
          if (document.querySelector('link[href="/assets/logo-animation.css"]') === link) {
            document.head.removeChild(link);
          }
        };
      }
    }
  }, [showAnimation]);

  return (
    <svg 
      key={key} // Key changes force React to remount the component
      width={width} 
      height={height} 
      viewBox="0 0 100 100" 
      xmlns="http://www.w3.org/2000/svg"
      className={`rounded ${className}`}
    >
      {/* Deep navy background (design system primary-900) */}
      <rect width="100" height="100" fill="#0f172a" />

      {/* Stylized N */}
      <path
        d="M30 80 L30 20 L70 80 L70 20"
        stroke="#FFFFFF"
        strokeWidth="6"
        fill="none"
        className={showAnimation ? "n-path" : ""}
      />

      {/* Neural connection - teal accent */}
      <line
        x1="30"
        y1="50"
        x2="70"
        y2="50"
        stroke="#14b8a6"
        strokeWidth="2.5"
        opacity="0.9"
        className={showAnimation ? "n-line" : ""}
      />
    </svg>
  );
}
