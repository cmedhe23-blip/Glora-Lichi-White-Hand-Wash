"use client";

import Image from "next/image";
import { PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { ProductAnchor } from "@/components/ProductAnchor";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

interface StoryChapterProps {
  mode: "flow" | "stacked";
}

export function BrandStory({ mode }: StoryChapterProps) {
  if (mode === "stacked") {
    return (
      <section
        id="brand-story"
        data-nav-tone="dark"
        className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden bg-gradient-to-b from-deep-burgundy to-[#421C25] text-pearl-white pt-[calc(var(--header-height)+2.5rem)] pb-20 px-[6vw]"
      >
        <div className="mx-auto max-w-[1520px] flex flex-col gap-10">
          <div
            className="relative mx-auto h-[36svh] min-h-[240px]"
            style={{
              aspectRatio: `${PRODUCT_ASSET_DIMENSIONS.width} / ${PRODUCT_ASSET_DIMENSIONS.height}`,
            }}
          >
            <Image
              src={productAssets.main}
              alt={`${PRODUCT_INFO.name} ${PRODUCT_INFO.volume}`}
              fill
              sizes="45vw"
              className="object-contain object-center drop-shadow-[0_18px_28px_rgba(25,9,13,0.45)]"
            />
          </div>

          <div data-protected-content="brand">
            <p className="text-eyebrow text-champagne mb-3">
              01 · The Brand Story
            </p>
            <h2 className="text-section-display font-light text-pearl-white">
              <span className="block">Soft Hands.</span>
              <span className="block italic">Healthy Skin.</span>
            </h2>
            <div className="mt-5 h-[1px] w-16 bg-champagne/60" />
            <p className="text-editorial-body text-warm-ivory/90 mt-5 max-w-md">
              Discover Glora Lichi White Hand Wash, featuring a refreshing Lichi
              fragrance for your everyday hand-washing ritual.
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-champagne/85 mt-6">
              {PRODUCT_INFO.brand} · {PRODUCT_INFO.volume}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="brand-story"
      data-story-chapter="brand"
      className="relative scroll-mt-[var(--header-height)] min-h-[92svh] md:min-h-[108vh] w-full flex items-center pt-[calc(var(--header-height)+2.5rem)] pb-20 md:pt-[calc(var(--header-height)+3.5rem)] md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-[6vw] lg:px-[7vw]">
        <div className="grid grid-cols-[minmax(0,1fr)_35vw] gap-3 md:gap-0 md:grid-cols-12 items-center w-full">
          {/* Cols 1-5: Protected Content Zone (LEFT) */}
          <div data-protected-content="brand" className="md:col-span-5">
            <p className="text-eyebrow text-champagne mb-3 md:mb-4">
              01 · The Brand Story
            </p>
            <AnimatedHeading
              lines={["Soft Hands.", "Healthy Skin."]}
              italicIndex={1}
              className="text-section-display font-light text-pearl-white"
            />
            <div className="mt-4 md:mt-6 h-[1px] w-14 md:w-16 bg-champagne/60" />
            <p className="text-editorial-body text-warm-ivory/90 mt-4 md:mt-6 max-w-md">
              Discover Glora Lichi White Hand Wash, featuring a refreshing Lichi
              fragrance for your everyday hand-washing ritual.
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-champagne/85 mt-6 md:mt-8">
              {PRODUCT_INFO.brand} · {PRODUCT_INFO.volume}
            </p>
          </div>

          {/* Cols 6-7: Protected Empty Space (>= 64px minimum gap) */}
          <div aria-hidden="true" className="hidden md:block md:col-span-2" />

          {/* Cols 8-12: Product Anchor Zone (RIGHT) */}
          <div className="md:col-span-5 h-[42svh] md:h-[70vh] flex items-center justify-center">
            <ProductAnchor name="brand" />
          </div>
        </div>
      </div>
    </section>
  );
}
