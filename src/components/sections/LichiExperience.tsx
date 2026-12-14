"use client";

import Image from "next/image";
import { PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { ProductAnchor } from "@/components/ProductAnchor";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

interface StoryChapterProps {
  mode: "flow" | "stacked";
}

export function LichiExperience({ mode }: StoryChapterProps) {
  if (mode === "stacked") {
    return (
      <section
        id="lichi-experience"
        data-nav-tone="dark"
        className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden bg-gradient-to-b from-[#421C25] to-[#52222C] text-pearl-white pt-[calc(var(--header-height)+2.5rem)] pb-20 px-[6vw]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 52% 48% at 24% 48%, rgba(244,201,216,0.16), transparent 72%), radial-gradient(ellipse 46% 52% at 82% 28%, rgba(213,187,145,0.14), transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1520px] flex flex-col gap-10">
          <div
            className="relative mx-auto h-[35svh] min-h-[230px]"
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

          <div data-protected-content="fragrance">
            <p className="text-eyebrow text-rose-silk mb-3">
              02 · Fragrance World
            </p>
            <h2 className="text-section-display font-light text-pearl-white">
              <span className="block">The Essence</span>
              <span className="block italic">of Lichi.</span>
            </h2>
            <div className="mt-5 h-[1px] w-16 bg-champagne/60" />
            <p className="text-editorial-body text-warm-ivory/90 mt-5 max-w-md">
              A delicate fruity fragrance that brings a refreshing scent to your
              everyday routine.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="lichi-experience"
      data-story-chapter="fragrance"
      className="relative scroll-mt-[var(--header-height)] min-h-[92svh] md:min-h-[110vh] w-full flex items-center pt-[calc(var(--header-height)+2.5rem)] pb-20 md:pt-[calc(var(--header-height)+3.5rem)] md:pb-28 overflow-hidden"
    >
      {/* Pure botanical rose-bronze lighting accents without any duplicate background bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 52% 48% at 24% 48%, rgba(244,201,216,0.16), transparent 72%), radial-gradient(ellipse 46% 52% at 82% 28%, rgba(213,187,145,0.14), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1520px] px-4 sm:px-[6vw] lg:px-[7vw]">
        <div className="grid grid-cols-[35vw_minmax(0,1fr)] gap-3 md:gap-0 md:grid-cols-12 items-center w-full">
          {/* Cols 1-5: Product Anchor Zone (LEFT) */}
          <div className="md:col-span-5 h-[42svh] md:h-[70vh] flex items-center justify-center">
            <ProductAnchor name="fragrance" />
          </div>

          {/* Cols 6-7: Protected Empty Space */}
          <div aria-hidden="true" className="hidden md:block md:col-span-2" />

          {/* Cols 8-12: Protected Content Zone (RIGHT) */}
          <div data-protected-content="fragrance" className="md:col-span-5">
            <p className="text-eyebrow text-rose-silk mb-3 md:mb-4">
              02 · Fragrance World
            </p>
            <AnimatedHeading
              lines={["The Essence", "of Lichi."]}
              italicIndex={1}
              className="text-section-display font-light text-pearl-white"
            />
            <div className="mt-4 md:mt-6 h-[1px] w-14 md:w-16 bg-champagne/60" />
            <p className="text-editorial-body text-warm-ivory/90 mt-4 md:mt-6 max-w-md">
              A delicate fruity fragrance that brings a refreshing scent to your
              everyday routine.
            </p>
            <p className="mt-5 md:mt-6 text-xs text-champagne/85 tracking-[0.18em] uppercase">
              Refreshing Lichi Fragrance · Pearlescent Wash
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
