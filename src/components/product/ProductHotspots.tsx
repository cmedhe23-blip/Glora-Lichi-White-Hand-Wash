"use client";

import { useEffect } from "react";
import { PRODUCT_BENEFITS, ProductBenefit } from "@/data/product";

interface ProductHotspotsProps {
  activeId: string | null;
  onSelect: (id: string | null) => void;
  /** Mounts/unmounts the hotspot tree without per-frame opacity re-renders */
  mounted: boolean;
  /** True only when settled inside Benefits anchor */
  interactive: boolean;
}

export function ProductHotspots({
  activeId,
  onSelect,
  mounted,
  interactive,
}: ProductHotspotsProps) {
  useEffect(() => {
    if (!activeId || !interactive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelect(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId, interactive, onSelect]);

  if (!mounted) return null;

  const activeBenefit: ProductBenefit | undefined = PRODUCT_BENEFITS.find(
    (b) => b.id === activeId
  );

  return (
    <div
      aria-hidden={!interactive}
      className={`absolute inset-0 z-30 ${
        interactive ? "pointer-events-none" : "pointer-events-none select-none"
      }`}
      aria-label="Product benefit annotations"
    >
      {PRODUCT_BENEFITS.map((benefit) => {
        const isActive = activeId === benefit.id;
        const isDimmed = activeId !== null && !isActive;

        return (
          <div
            key={benefit.id}
            style={{
              left: `${benefit.anchorX}%`,
              top: `${benefit.anchorY}%`,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
              isDimmed ? "opacity-35" : "opacity-100"
            }`}
          >
            {/* Fine Champagne Connector Line */}
            <div
              aria-hidden="true"
              className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1px] transition-all duration-300 ${
                benefit.calloutSide === "left"
                  ? "right-full mr-1.5 origin-right"
                  : "left-full ml-1.5 origin-left"
              } ${
                isActive
                  ? "w-14 lg:w-20 bg-glora-magenta"
                  : "w-10 lg:w-14 bg-champagne"
              }`}
            />

            {/* Small Champagne Marker */}
            <button
              type="button"
              tabIndex={interactive ? 0 : -1}
              onClick={() => interactive && onSelect(isActive ? null : benefit.id)}
              aria-expanded={isActive}
              aria-controls={`hotspot-panel-${benefit.id}`}
              aria-label={`${benefit.title}: ${benefit.subtitle}`}
              className={`relative flex h-7 w-7 items-center justify-center rounded-full ${
                interactive ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
              }`}
            >
              <span
                aria-hidden="true"
                className={`hotspot-pulse absolute inset-0 rounded-full border ${
                  isActive
                    ? "border-glora-magenta bg-glora-magenta/15"
                    : "border-champagne bg-champagne/25"
                }`}
              />
              <span
                aria-hidden="true"
                className={`relative h-2.5 w-2.5 rounded-full border transition-transform duration-300 ${
                  isActive
                    ? "scale-125 border-pearl-white bg-glora-magenta"
                    : "border-deep-burgundy/70 bg-champagne"
                }`}
              />
            </button>

            {/* Editorial Leader-Line Text Annotation (NO rectangular boxes or tilted cards) */}
            <button
              type="button"
              tabIndex={interactive ? 0 : -1}
              onClick={() => interactive && onSelect(isActive ? null : benefit.id)}
              className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-52 lg:w-60 transition-opacity duration-300 ${
                interactive ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
              } ${
                benefit.calloutSide === "left"
                  ? "right-full mr-16 lg:mr-22 text-right"
                  : "left-full ml-16 lg:ml-22 text-left"
              }`}
            >
              <span className="block text-[11px] uppercase tracking-[0.2em] text-glora-magenta font-medium">
                {benefit.subtitle}
              </span>
              <span className="block font-serif text-xl lg:text-2xl text-deep-burgundy leading-tight mt-0.5">
                {benefit.title}
              </span>
              {isActive && (
                <span
                  id={`hotspot-panel-${benefit.id}`}
                  className="mt-1.5 block text-sm leading-relaxed text-deep-burgundy/85"
                >
                  {benefit.description}
                </span>
              )}
            </button>
          </div>
        );
      })}

      {/* Mobile Compact Detail Strip */}
      {interactive && activeBenefit && (
        <div
          role="region"
          aria-live="polite"
          className="pointer-events-auto md:hidden fixed bottom-4 left-4 right-4 z-40 rounded-[2px] border border-deep-burgundy/15 bg-pearl-white/95 p-4 text-deep-burgundy backdrop-blur-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-glora-magenta">
                {activeBenefit.subtitle}
              </p>
              <h3 className="font-serif text-xl mt-0.5">
                {activeBenefit.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelect(null)}
              aria-label="Close benefit detail"
              className="px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] border border-deep-burgundy/25 text-deep-burgundy rounded-[2px]"
            >
              Close
            </button>
          </div>
          <p className="text-sm leading-relaxed text-deep-burgundy/85 mt-2">
            {activeBenefit.description}
          </p>
        </div>
      )}
    </div>
  );
}
