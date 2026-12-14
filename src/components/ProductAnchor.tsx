"use client";

import { StorySectionKey } from "@/data/product";

interface ProductAnchorProps {
  name: StorySectionKey | "ending";
  className?: string;
}

/**
 * Invisible layout-aware anchor placed inside each section's protected product zone.
 * Measured via getBoundingClientRect() to compute collision-free bottle destinations.
 */
export function ProductAnchor({ name, className = "" }: ProductAnchorProps) {
  return (
    <div
      data-product-anchor={name}
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full ${className}`}
    />
  );
}
