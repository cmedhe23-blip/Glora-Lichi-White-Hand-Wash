"use client";

import { useState } from "react";
import Image from "next/image";
import { COMPANY_INFO, PRODUCT_BENEFITS, PRODUCT_INFO } from "@/data/product";
import { productAssets } from "@/data/productAssets";

type PhotoAngle = "front" | "back" | "lifestyle";

const ANGLES: Array<{
  id: PhotoAngle;
  label: string;
  src: string;
  alt: string;
  caption: string;
}> = [
  {
    id: "front",
    label: "Front View",
    src: productAssets.front,
    alt: "Glora Lichi White Hand Wash 250 ml front bottle view",
    caption:
      "Original transparent rounded-shoulder bottle with magenta lotus crest, white dispensing pump, and Lichi motif.",
  },
  {
    id: "back",
    label: "Back View",
    src: productAssets.back,
    alt: "Glora Lichi White Hand Wash back label with product benefits, 8-ingredient list, and directions",
    caption:
      "Verified back packaging presenting Moisturizing Formula, Gentle on Skin, pH Balanced, full ingredient list, and 250 ml net volume.",
  },
  {
    id: "lifestyle",
    label: "Studio Still",
    src: productAssets.lifestyle,
    alt: "Glora Lichi White Hand Wash lifestyle studio photograph with white blossoms and lychees",
    caption:
      "Editorial studio photograph surrounded by white blossoms and fresh lychees.",
  },
];

export function ProductViewer() {
  const [angle, setAngle] = useState<PhotoAngle>("front");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });

  const current = ANGLES.find((a) => a.id === angle) ?? ANGLES[0];

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleAngleChange = (next: PhotoAngle) => {
    setAngle(next);
    handleReset();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Studio Inspection Stage (Smooth Crossfade Between Normalized Front & Back) */}
      <div className="lg:col-span-7 relative">
        <div
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            setDragging(true);
            setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
          }}
          onPointerMove={(e) => {
            if (!dragging || zoom <= 1) return;
            setPan({
              x: Math.max(-160, Math.min(160, e.clientX - dragOrigin.x)),
              y: Math.max(-200, Math.min(200, e.clientY - dragOrigin.y)),
            });
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          className={`relative h-[46svh] min-h-[280px] max-h-[460px] sm:h-[580px] sm:max-h-none w-full overflow-hidden rounded-[2px] border border-deep-burgundy/12 bg-gradient-to-b from-pearl-white via-[#FAF3ED] to-warm-ivory select-none ${
            zoom > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
          }`}
        >
          <div
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
            className="relative h-full w-full transition-transform duration-200 ease-out"
          >
            {ANGLES.map((item) => {
              const active = item.id === angle;
              return (
                <div
                  key={item.id}
                  aria-hidden={!active}
                  style={{
                    transform: active
                      ? "perspective(1200px) rotateY(0deg)"
                      : "perspective(1200px) rotateY(12deg)",
                  }}
                  className={`absolute inset-0 transition-all duration-500 ${
                    active
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 55vw"
                    className={
                      item.id === "lifestyle"
                        ? "object-cover"
                        : "object-contain object-center p-7 sm:p-10 drop-shadow-[0_18px_28px_rgba(41,11,22,0.16)]"
                    }
                  />
                </div>
              );
            })}
          </div>

          {/* Zoom Controls Overlay (Deliberate Button Control — Never Traps Page Scroll) */}
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-pearl-white/95 border border-deep-burgundy/15 px-3 py-1.5 rounded-[2px] backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
              aria-label="Zoom out product photograph"
              className="px-2 py-0.5 text-sm text-deep-burgundy hover:text-glora-magenta cursor-pointer"
            >
              −
            </button>
            <span className="text-xs font-medium tracking-[0.12em] text-deep-burgundy/85 min-w-11 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.35).toFixed(2))))}
              aria-label="Zoom in product photograph"
              className="px-2 py-0.5 text-sm text-deep-burgundy hover:text-glora-magenta cursor-pointer"
            >
              +
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="ml-1 border-l border-deep-burgundy/15 pl-2.5 text-xs uppercase tracking-[0.16em] text-glora-magenta cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Controls & Verified Specifications */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <p className="text-eyebrow text-glora-magenta mb-3">
            Studio Photography
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-light text-deep-burgundy">
            {PRODUCT_INFO.shortName}
          </h3>
          <p className="text-editorial-body text-deep-burgundy/85 mt-3">
            {current.caption}
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {ANGLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAngleChange(item.id)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border rounded-[2px] transition-colors cursor-pointer ${
                  angle === item.id
                    ? "border-deep-burgundy bg-deep-burgundy text-pearl-white"
                    : "border-deep-burgundy/25 text-deep-burgundy hover:border-deep-burgundy"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <dl className="mt-8 space-y-2.5 border-t border-deep-burgundy/12 pt-5 text-base">
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                Brand &amp; Company
              </dt>
              <dd className="text-right text-deep-burgundy">
                <span className="font-serif text-xl">{PRODUCT_INFO.brand}</span>{" "}
                <span className="text-xs uppercase tracking-[0.14em] text-deep-burgundy/75 block">
                  {COMPANY_INFO.companyName}
                </span>
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                About Product
              </dt>
              <dd className="text-right font-medium text-deep-burgundy">
                {COMPANY_INFO.aboutProduct} · {PRODUCT_INFO.volume}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                Care Benefits
              </dt>
              <dd className="text-right text-sm sm:text-base text-deep-burgundy/90">
                {PRODUCT_BENEFITS.map((b) => b.title).join(" · ")}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                MRP &amp; Batch
              </dt>
              <dd className="text-right text-sm sm:text-base font-medium text-deep-burgundy">
                MRP {COMPANY_INFO.mrp} · Batch No. {COMPANY_INFO.batchNumber}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                Mfg. &amp; Shelf Life
              </dt>
              <dd className="text-right text-sm text-deep-burgundy/90">
                <span className="block font-medium text-deep-burgundy">
                  Mfg: {COMPANY_INFO.manufacturingDate}
                </span>
                <span className="block text-xs sm:text-sm text-deep-burgundy/75">
                  {COMPANY_INFO.bestBefore}
                </span>
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                Manufactured By
              </dt>
              <dd className="text-right text-sm sm:text-base text-deep-burgundy/90">
                {COMPANY_INFO.manufacturedBy}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-deep-burgundy/10 pb-2">
              <dt className="text-xs uppercase tracking-[0.18em] text-deep-burgundy/70 self-center">
                Customer Care
              </dt>
              <dd className="text-right text-sm text-deep-burgundy/90">
                <a
                  href={`tel:${COMPANY_INFO.customerCareNumber}`}
                  className="hover:text-glora-magenta transition-colors block"
                >
                  {COMPANY_INFO.customerCareNumber}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-glora-magenta transition-colors block text-xs sm:text-sm text-deep-burgundy/80"
                >
                  {COMPANY_INFO.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
