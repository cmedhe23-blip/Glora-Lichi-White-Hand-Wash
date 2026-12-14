"use client";

import Image from "next/image";
import { DAILY_RITUAL_STEPS, PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { ProductAnchor } from "@/components/ProductAnchor";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

interface StoryChapterProps {
  mode: "flow" | "stacked";
}

export function DailyRitual({ mode }: StoryChapterProps) {
  const ritualSteps = (
    <>
      <ol className="mt-7 space-y-5">
        {DAILY_RITUAL_STEPS.map((step) => (
          <li
            key={step.number}
            className="flex items-start gap-4 border-b border-deep-burgundy/12 pb-4"
          >
            <span className="font-serif italic text-2xl lg:text-3xl text-glora-magenta leading-none pt-0.5">
              {step.number}.
            </span>
            <div>
              <h3 className="font-serif text-xl lg:text-2xl text-deep-burgundy leading-tight">
                {step.title}
              </h3>
              <p className="text-base text-deep-burgundy/85 mt-0.5 leading-snug">
                {step.instruction}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 overflow-hidden rounded-[2px] border border-deep-burgundy/12 max-w-sm">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={productAssets.pumpCloseup}
            alt="Macro view of Glora white dispensing pump releasing a crystal-clear droplet"
            fill
            sizes="(max-width: 1024px) 90vw, 380px"
            className="object-cover"
          />
        </div>
      </div>
    </>
  );

  if (mode === "stacked") {
    return (
      <section
        id="how-to-use"
        data-nav-tone="light"
        className="relative scroll-mt-[var(--header-height)] w-full overflow-hidden bg-warm-ivory text-deep-burgundy pt-[calc(var(--header-height)+2.5rem)] pb-20 px-[6vw]"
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

          <div data-protected-content="ritual">
            <p className="text-eyebrow text-glora-magenta mb-2">
              05 · How to Use
            </p>
            <h2 className="text-section-display font-light text-deep-burgundy">
              Your Daily <span className="italic">Ritual.</span>
            </h2>
            {ritualSteps}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="how-to-use"
      data-story-chapter="ritual"
      className="relative scroll-mt-[var(--header-height)] min-h-[96svh] md:min-h-[112vh] w-full flex items-center pt-[calc(var(--header-height)+2.5rem)] pb-20 md:pt-[calc(var(--header-height)+3.5rem)] md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-[6vw] lg:px-[7vw]">
        <div className="grid grid-cols-[35vw_minmax(0,1fr)] gap-3 md:gap-0 md:grid-cols-12 items-center w-full">
          {/* Cols 1-5: Product Anchor Zone (LEFT) */}
          <div className="md:col-span-5 h-[44svh] md:h-[70vh] flex items-center justify-center">
            <ProductAnchor name="ritual" />
          </div>

          {/* Cols 6-7: Protected Empty Space */}
          <div aria-hidden="true" className="hidden md:block md:col-span-2" />

          {/* Cols 8-12: Protected Content Zone (RIGHT) */}
          <div data-protected-content="ritual" className="md:col-span-5">
            <p className="text-eyebrow text-glora-magenta mb-2">
              05 · How to Use
            </p>
            <AnimatedHeading
              lines={["Your Daily", "Ritual."]}
              italicIndex={1}
              className="text-section-display font-light text-deep-burgundy"
            />
            {ritualSteps}
          </div>
        </div>
      </div>
    </section>
  );
}
