"use client";

import Image from "next/image";
import { PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ProductAnchor } from "@/components/ProductAnchor";

/**
 * Signature Ending owns its own in-flow bottle so it scrolls naturally upward
 * above the Footer — never fixed or sliced off by the Footer.
 */
export function SignatureEnding() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="ending"
      data-nav-tone="light"
      className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden marble-sheen text-deep-burgundy pt-[calc(var(--header-height)+3rem)] pb-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-champagne/20 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1520px] px-[6vw] lg:px-[7vw]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Mobile Upper Bottle */}
          <div className="lg:hidden flex justify-center">
            <div
              className="relative h-[40svh] min-h-[200px]"
              style={{
                aspectRatio: `${PRODUCT_ASSET_DIMENSIONS.width} / ${PRODUCT_ASSET_DIMENSIONS.height}`,
              }}
            >
              <Image
                src={productAssets.front}
                alt={`${PRODUCT_INFO.name} ${PRODUCT_INFO.volume}`}
                fill
                sizes="48vw"
                className="object-contain object-center drop-shadow-[0_18px_28px_rgba(41,11,22,0.18)]"
              />
            </div>
          </div>

          {/* Left Signature Block (Cols 1-5) */}
          <div data-protected-content="ending" className="lg:col-span-5">
            <p className="text-eyebrow text-glora-magenta mb-3">
              {PRODUCT_INFO.brand}
            </p>
            <AnimatedHeading
              lines={[PRODUCT_INFO.shortName]}
              className="text-section-display font-normal text-deep-burgundy"
            />
            <p className="font-serif italic text-2xl sm:text-3xl text-chocolate-rose mt-4">
              {PRODUCT_INFO.tagline}
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-deep-burgundy/75 mt-5">
              {PRODUCT_INFO.volumeLabel}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <LuxuryButton
                variant="burgundy"
                onClick={() => scrollTo("#ingredients")}
                ariaLabel="Explore Ingredients"
              >
                Explore Ingredients
              </LuxuryButton>
              <LuxuryButton
                variant="burgundy"
                onClick={() => scrollTo(0)}
                ariaLabel="Explore Again from the beginning"
                className="border-deep-burgundy/30 bg-pearl-white/70"
              >
                Explore Again
              </LuxuryButton>
            </div>
          </div>

          {/* Cols 6-7 Protected Spacer */}
          <div aria-hidden="true" className="hidden lg:block lg:col-span-2" />

          {/* Right Product Showcase (Cols 8-12, scrolls cleanly above Footer) */}
          <div className="hidden lg:flex lg:col-span-5 justify-center relative">
            <div
              data-product-bbox="ending"
              className="relative h-[68vh] max-h-[620px]"
              style={{
                aspectRatio: `${PRODUCT_ASSET_DIMENSIONS.width} / ${PRODUCT_ASSET_DIMENSIONS.height}`,
              }}
            >
              <ProductAnchor name="ending" className="absolute inset-0" />
              <Image
                src={productAssets.front}
                alt={`${PRODUCT_INFO.name} ${PRODUCT_INFO.volume}`}
                fill
                sizes="26vw"
                className="object-contain object-center drop-shadow-[0_20px_32px_rgba(41,11,22,0.18)]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 h-5 w-[68%] -translate-x-1/2 rounded-full bg-midnight-burgundy/25 blur-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
