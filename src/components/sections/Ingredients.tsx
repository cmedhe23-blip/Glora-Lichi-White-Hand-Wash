"use client";

import Image from "next/image";
import { APPROVED_INGREDIENTS, PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { ProductAnchor } from "@/components/ProductAnchor";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

interface StoryChapterProps {
  mode: "flow" | "stacked";
}

export function Ingredients({ mode }: StoryChapterProps) {
  const ingredientGrid = (
    <ol className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-deep-burgundy/15 pt-5">
      {APPROVED_INGREDIENTS.map((item) => (
        <li
          key={item.name}
          className="flex items-baseline gap-3.5 border-b border-deep-burgundy/10 pb-3"
        >
          <span className="text-xs font-medium tracking-[0.16em] text-glora-magenta">
            {item.index}
          </span>
          <div>
            <p className="font-serif text-xl lg:text-[22px] font-medium text-deep-burgundy leading-snug">
              {item.name}
            </p>
            <p className="text-base text-deep-burgundy/85 mt-0.5 leading-snug">
              {item.role}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );

  if (mode === "stacked") {
    return (
      <section
        id="ingredients"
        data-nav-tone="light"
        className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden bg-pearl-white text-deep-burgundy pt-[calc(var(--header-height)+2.5rem)] pb-20 px-[6vw]"
      >
        <div className="mx-auto max-w-[1520px] flex flex-col gap-10">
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
              sizes="42vw"
              className="object-contain object-center drop-shadow-[0_16px_26px_rgba(41,11,22,0.16)]"
            />
          </div>

          <div data-protected-content="ingredients">
            <p className="text-eyebrow text-glora-magenta mb-3">
              04 · Formula Exploration
            </p>
            <h2 className="text-section-display font-light text-deep-burgundy">
              Inside Every <span className="italic">Drop.</span>
            </h2>
            <p className="text-editorial-body text-deep-burgundy/85 mt-4 max-w-lg">
              Transparently formulated for gentle everyday cleansing, pairing
              mild lathering agents with skin-softening care.
            </p>
            {ingredientGrid}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="ingredients"
      data-story-chapter="ingredients"
      className="relative scroll-mt-[var(--header-height)] min-h-[96svh] md:min-h-[110vh] w-full flex items-center pt-[calc(var(--header-height)+2.5rem)] pb-20 md:pt-[calc(var(--header-height)+3.5rem)] md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-[6vw] lg:px-[7vw]">
        <div className="grid grid-cols-[minmax(0,1fr)_35vw] gap-3 md:gap-0 md:grid-cols-12 items-center w-full">
          {/* Cols 1-6: Editorial Ingredients List (LEFT, 16-18px readable contrast) */}
          <div data-protected-content="ingredients" className="md:col-span-6">
            <p className="text-eyebrow text-glora-magenta mb-3">
              04 · Formula Exploration
            </p>
            <AnimatedHeading
              lines={["Inside Every", "Drop."]}
              italicIndex={1}
              className="text-section-display font-light text-deep-burgundy"
            />
            <p className="text-editorial-body text-deep-burgundy/85 mt-4 max-w-lg">
              Transparently formulated for gentle everyday cleansing, pairing
              mild lathering agents with skin-softening care.
            </p>
            {ingredientGrid}
          </div>

          {/* Col 7: Protected Empty Space (>= 64px minimum gap) */}
          <div aria-hidden="true" className="hidden md:block md:col-span-1" />

          {/* Cols 8-12: Product Anchor Zone (RIGHT) */}
          <div className="md:col-span-5 h-[44svh] md:h-[70vh] flex items-center justify-center">
            <ProductAnchor name="ingredients" />
          </div>
        </div>
      </div>
    </section>
  );
}
