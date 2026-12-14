"use client";

import Image from "next/image";
import { PRODUCT_BENEFITS, PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { ProductAnchor } from "@/components/ProductAnchor";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

interface BenefitsProps {
  mode: "flow" | "stacked";
  activeBenefitId?: string | null;
  onSelectBenefit?: (id: string | null) => void;
}

export function Benefits({
  mode,
  activeBenefitId,
  onSelectBenefit,
}: BenefitsProps) {
  if (mode === "stacked") {
    return (
      <section
        id="benefits"
        data-nav-tone="light"
        className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden bg-gradient-to-b from-[#F9E5ED] to-pearl-white text-deep-burgundy pt-[calc(var(--header-height)+2.5rem)] pb-20 px-[6vw]"
      >
        <div className="mx-auto max-w-[1520px] flex flex-col items-center text-center gap-8">
          <div data-protected-content="benefits">
            <p className="text-eyebrow text-glora-magenta mb-3">
              03 · Everyday Care
            </p>
            <h2 className="text-section-display font-light text-deep-burgundy">
              Crafted for <span className="italic">Daily Comfort.</span>
            </h2>
          </div>

          <div
            className="relative mx-auto h-[34svh] min-h-[220px]"
            style={{
              aspectRatio: `${PRODUCT_ASSET_DIMENSIONS.width} / ${PRODUCT_ASSET_DIMENSIONS.height}`,
            }}
          >
            <Image
              src={productAssets.main}
              alt={`${PRODUCT_INFO.name} ${PRODUCT_INFO.volume}`}
              fill
              sizes="42vw"
              className="object-contain object-center drop-shadow-[0_16px_26px_rgba(41,11,22,0.18)]"
            />
          </div>

          <div className="w-full max-w-md space-y-4 text-left border-t border-deep-burgundy/12 pt-6">
            {PRODUCT_BENEFITS.map((b) => {
              const selected = activeBenefitId === b.id;
              return (
                <div
                  key={b.id}
                  className="border-b border-deep-burgundy/10 pb-3.5"
                >
                  <button
                    type="button"
                    aria-expanded={selected}
                    onClick={() => onSelectBenefit?.(selected ? null : b.id)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-glora-magenta">
                        {b.subtitle}
                      </span>
                      <span className="font-serif text-2xl text-deep-burgundy">
                        {b.title}
                      </span>
                    </div>
                    <span className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/65">
                      {selected ? "Hide" : "View"}
                    </span>
                  </button>
                  {selected && (
                    <p className="mt-2 text-base text-deep-burgundy/85 leading-relaxed">
                      {b.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="benefits"
      data-story-chapter="benefits"
      className="relative scroll-mt-[var(--header-height)] min-h-[84svh] md:min-h-[115vh] w-full flex flex-col justify-between pt-[calc(var(--header-height)+2rem)] pb-16 md:pt-[calc(var(--header-height)+3rem)] md:pb-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-[6vw] lg:px-[7vw] flex flex-col items-center gap-6 md:gap-8">
        {/* Heading cleanly above product */}
        <div data-protected-content="benefits" className="text-center">
          <p className="text-eyebrow text-glora-magenta mb-2">
            03 · Everyday Care
          </p>
          <AnimatedHeading
            lines={["Crafted for Daily Comfort."]}
            className="text-section-display font-light text-deep-burgundy"
          />
          <p className="text-sm md:text-base text-deep-burgundy/80 mt-2">
            Select a champagne marker beside the bottle to inspect each care benefit.
          </p>
        </div>

        {/* Lower Center Product Zone */}
        <div className="w-full max-w-lg h-[38svh] md:h-[58vh] flex items-center justify-center">
          <ProductAnchor name="benefits" />
        </div>
      </div>
    </section>
  );
}
