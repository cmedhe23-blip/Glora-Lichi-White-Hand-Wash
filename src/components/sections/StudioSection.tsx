"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProductViewer } from "@/components/product/ProductViewer";

const DynamicProductStudio = dynamic(
  () =>
    import("@/components/product/ProductStudio").then(
      (mod) => mod.ProductStudio
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[480px] sm:h-[580px] w-full flex items-center justify-center border border-deep-burgundy/12 bg-pearl-white/70">
        <p className="text-xs uppercase tracking-[0.22em] text-deep-burgundy/65">
          Initializing 3D Product Studio…
        </p>
      </div>
    ),
  }
);

let cachedWebglResult: boolean | null = null;
function getWebglSnapshot(): boolean {
  if (cachedWebglResult !== null) return cachedWebglResult;
  try {
    const canvas = document.createElement("canvas");
    cachedWebglResult = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    cachedWebglResult = false;
  }
  return cachedWebglResult;
}
function subscribeNoop() {
  return () => {};
}

export function StudioSection() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebglSnapshot,
    () => false
  );
  // Default to verified high-res Studio Photography so packaging artwork is 100% faithful
  const [preferredMode, setPreferredMode] = useState<"photo" | "3d">("photo");
  const [shouldLoadStudio, setShouldLoadStudio] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const activeMode =
    !webglSupported || reducedMotion ? "photo" : preferredMode;

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target || shouldLoadStudio) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadStudio(true);
          io.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [shouldLoadStudio]);

  return (
    <section
      id="studio"
      data-nav-tone="light"
      className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden bg-gradient-to-b from-[#F7EEE8] via-[#FAF5F0] to-[#F8EFE8] text-deep-burgundy pt-[calc(var(--header-height)+3rem)] pb-24 lg:pb-28"
    >
      <div
        ref={sentinelRef}
        className="mx-auto w-full max-w-[1520px] px-[6vw] lg:px-[7vw]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-deep-burgundy/12 pb-8 mb-12">
          <div data-protected-content="studio">
            <p className="text-eyebrow text-glora-magenta mb-3">
              06 · Product Exploration
            </p>
            <AnimatedHeading
              lines={["The Product", "Studio."]}
              italicIndex={1}
              className="text-section-display font-light text-deep-burgundy"
            />
          </div>

          <div
            role="tablist"
            aria-label="Product inspection mode"
            className="inline-flex border border-deep-burgundy/25 rounded-[2px] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "photo"}
              onClick={() => setPreferredMode("photo")}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                activeMode === "photo"
                  ? "bg-deep-burgundy text-pearl-white"
                  : "text-deep-burgundy/75 hover:text-deep-burgundy"
              }`}
            >
              Studio Photography
            </button>
            {webglSupported && !reducedMotion && (
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === "3d"}
                onClick={() => setPreferredMode("3d")}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                  activeMode === "3d"
                    ? "bg-deep-burgundy text-pearl-white"
                    : "text-deep-burgundy/75 hover:text-deep-burgundy"
                }`}
              >
                3D Studio
              </button>
            )}
          </div>
        </div>

        {activeMode === "3d" && shouldLoadStudio ? (
          <DynamicProductStudio />
        ) : (
          <ProductViewer />
        )}
      </div>
    </section>
  );
}
