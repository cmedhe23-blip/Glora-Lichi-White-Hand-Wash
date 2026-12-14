"use client";

import { useEffect, useState } from "react";

export interface ResponsiveMetrics {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  aspectRatio: number;
}

const DEFAULT_METRICS: ResponsiveMetrics = {
  width: 1440,
  height: 900,
  isMobile: false,
  isTablet: false,
  isDesktop: true,
  aspectRatio: 16 / 10,
};

export function useResponsiveAnimation(): ResponsiveMetrics {
  const [metrics, setMetrics] = useState<ResponsiveMetrics>(DEFAULT_METRICS);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      const width = window.innerWidth;
      const height = window.innerHeight || 1;
      setMetrics((prev) => {
        // Ignore minor Android/iOS URL bar collapse height shifts when width is unchanged
        if (
          width < 1024 &&
          Math.abs(width - prev.width) < 2 &&
          Math.abs(height - prev.height) < 130
        ) {
          return prev;
        }
        return {
          width,
          height,
          isMobile: width < 768,
          isTablet: width >= 768 && width < 1024,
          isDesktop: width >= 1024,
          aspectRatio: width / height,
        };
      });
    };

    const handleResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return metrics;
}
