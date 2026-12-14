"use client";

import Image from "next/image";
import { COMPANY_INFO, NAV_LINKS, PRODUCT_INFO } from "@/data/product";
import { productAssets } from "@/data/productAssets";
import { useSmoothScroll } from "./SmoothScroll";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer
      data-protected-footer="true"
      className="relative z-20 border-t border-deep-burgundy/15 bg-warm-ivory text-deep-burgundy pb-safe"
    >
      <div className="mx-auto max-w-[1520px] px-[6vw] lg:px-[7vw] py-12 lg:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <div className="relative h-12 w-18 shrink-0">
              <Image
                src={productAssets.logo}
                alt="Glora®"
                fill
                sizes="72px"
                className="object-contain"
              />
            </div>
            <div>
              <p className="font-serif text-2xl tracking-tight text-deep-burgundy">
                {PRODUCT_INFO.name}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-deep-burgundy/75 mt-1">
                {COMPANY_INFO.aboutProduct} · {PRODUCT_INFO.tagline} · {PRODUCT_INFO.volumeLabel}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.targetId}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.targetId === "experience") {
                    scrollTo(0);
                  } else {
                    scrollTo(`#${link.targetId}`);
                  }
                }}
                className="text-xs sm:text-sm uppercase tracking-[0.16em] text-deep-burgundy/80 hover:text-glora-magenta transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#studio");
              }}
              className="text-xs sm:text-sm uppercase tracking-[0.16em] text-deep-burgundy/80 hover:text-glora-magenta transition-colors"
            >
              Product Studio
            </a>
          </nav>
        </div>

        {/* Company, Manufacturing & Customer Care Details */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-deep-burgundy/12 pt-7 text-sm text-deep-burgundy/85">
          <div className="space-y-1.5">
            <p className="text-xs uppercase tracking-[0.2em] text-glora-magenta font-medium">
              {COMPANY_INFO.companyName}
            </p>
            <p>
              Manufactured by {COMPANY_INFO.manufacturedBy} · Net Quantity:{" "}
              {PRODUCT_INFO.volume}
            </p>
            <p className="text-deep-burgundy/80">
              MRP: {COMPANY_INFO.mrp} · Batch Number: {COMPANY_INFO.batchNumber} ·
              Date of Manufacturing: {COMPANY_INFO.manufacturingDate}
            </p>
            <p className="text-xs text-deep-burgundy/75">
              {COMPANY_INFO.bestBefore}.
            </p>
          </div>

          <div className="space-y-1.5 md:text-right">
            <p className="text-xs uppercase tracking-[0.2em] text-glora-magenta font-medium">
              Customer Care
            </p>
            <p>
              Customer Care Number:{" "}
              <a
                href={`tel:${COMPANY_INFO.customerCareNumber}`}
                className="font-medium text-deep-burgundy hover:text-glora-magenta transition-colors"
              >
                {COMPANY_INFO.customerCareNumber}
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-medium text-deep-burgundy hover:text-glora-magenta transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
            <p className="font-serif italic text-base text-deep-burgundy pt-0.5">
              {COMPANY_INFO.closingNote}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-deep-burgundy/12 pt-6 text-sm text-deep-burgundy/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{PRODUCT_INFO.subTagline}.</p>
          <p>{PRODUCT_INFO.brand} — The Essence of Elegance.</p>
        </div>
      </div>
    </footer>
  );
}
