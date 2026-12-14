"use client";

import React from "react";
import Image from "next/image";
import { PRODUCT_INFO } from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import { ProductHotspots } from "./product/ProductHotspots";

interface PersistentProductProps {
  boxRef: React.RefObject<HTMLDivElement | null>;
  tiltRef: React.RefObject<HTMLDivElement | null>;
  sheenRef: React.RefObject<HTMLDivElement | null>;
  shadowRef: React.RefObject<HTMLDivElement | null>;
  hotspotsWrapRef: React.RefObject<HTMLDivElement | null>;
  visible: boolean;
  benefitsMounted: boolean;
  benefitsInteractive: boolean;
  activeBenefitId: string | null;
  onSelectBenefit: (id: string | null) => void;
}

/**
 * Single persistent 2D travelling product layer scoped strictly inside #story-stage.
 * Features zero-reflow GPU translate3d + scale, 2.5D inward perspective turn,
 * dynamic champagne glass sheen sweep, and zero duplicate bottles.
 */
export function PersistentProduct({
  boxRef,
  tiltRef,
  sheenRef,
  shadowRef,
  hotspotsWrapRef,
  visible,
  benefitsMounted,
  benefitsInteractive,
  activeBenefitId,
  onSelectBenefit,
}: PersistentProductProps) {
  return (
    <div
      aria-hidden={!benefitsInteractive}
      className={`pointer-events-none absolute inset-0 z-20 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={boxRef}
        data-product-bbox="persistent"
        style={{
          left: 0,
          top: 0,
          height: "65vh",
          aspectRatio: `${PRODUCT_ASSET_DIMENSIONS.width} / ${PRODUCT_ASSET_DIMENSIONS.height}`,
          transformOrigin: "center center",
        }}
        className="absolute will-change-transform"
      >
        {/* 2.5D Perspective Turn Wrapper */}
        <div
          ref={tiltRef}
          style={{ transform: "perspective(1400px) rotateY(0deg)" }}
          className="relative h-full w-full will-change-transform"
        >
          {/* GPU-friendly subtle studio depth glow behind bottle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-14%] inset-y-[4%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(25,9,13,0.18)_0%,transparent_72%)]"
          />

          <Image
            src={productAssets.main}
            alt={`${PRODUCT_INFO.name} ${PRODUCT_INFO.volume}`}
            fill
            sizes="(max-width: 1024px) 36vw, 24vw"
            className="object-contain object-center"
            priority
          />

          {/* Subtle Dynamic Champagne Light Sheen Masked to Bottle Silhouette (GPU compositor only) */}
          <div
            aria-hidden="true"
            style={{
              WebkitMaskImage: `url(${productAssets.main})`,
              maskImage: `url(${productAssets.main})`,
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
            }}
            className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light"
          >
            <div
              ref={sheenRef}
              style={{
                opacity: 0,
                background:
                  "linear-gradient(108deg, transparent 34%, rgba(255,249,243,0.45) 50%, transparent 66%)",
              }}
              className="absolute inset-y-0 -inset-x-[60%] will-change-transform"
            />
          </div>

          {/* Soft Grounded Studio Contact Shadow */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="absolute -bottom-3 left-1/2 h-5 w-[68%] -translate-x-1/2 rounded-full bg-midnight-burgundy/35 blur-md will-change-transform"
          />

          {/* Anchored Champagne Hotspots (opacity driven imperatively; keyboard/pointer enabled only when interactive) */}
          <div
            ref={hotspotsWrapRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0"
          >
            <ProductHotspots
              activeId={activeBenefitId}
              onSelect={onSelectBenefit}
              mounted={benefitsMounted}
              interactive={benefitsInteractive}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
