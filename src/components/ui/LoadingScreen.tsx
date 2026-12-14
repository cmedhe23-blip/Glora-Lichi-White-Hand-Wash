"use client";

import Image from "next/image";
import { productAssets } from "@/data/productAssets";

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-burgundy transition-opacity duration-700 pointer-events-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-14 w-20 opacity-90">
          <Image
            src={productAssets.logo}
            alt="Glora"
            fill
            sizes="80px"
            className="object-contain brightness-0 invert"
            priority
          />
        </div>
        <p className="text-eyebrow text-champagne/90">
          Lichi White Hand Wash
        </p>
        <div className="h-[1px] w-32 overflow-hidden bg-champagne/20">
          <div className="h-full w-1/2 animate-pulse bg-champagne" />
        </div>
      </div>
    </div>
  );
}
