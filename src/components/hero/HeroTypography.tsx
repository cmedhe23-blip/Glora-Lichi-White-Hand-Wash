"use client";

import React from "react";
import { PRODUCT_INFO } from "@/data/product";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { ScrollIndicator } from "./ScrollIndicator";

interface HeroTypographyProps {
  chapter1Ref: React.RefObject<HTMLDivElement | null>;
  chapterWhisperRef: React.RefObject<HTMLDivElement | null>;
  chapterTitleRef: React.RefObject<HTMLSpanElement | null>;
  chapter7Ref: React.RefObject<HTMLDivElement | null>;
  progressFillRef: React.RefObject<HTMLSpanElement | null>;
  skipRef: React.RefObject<HTMLButtonElement | null>;
  onDiscoverClick: () => void;
  onSkipClick: () => void;
}

export function HeroTypography({
  chapter1Ref,
  chapterWhisperRef,
  chapterTitleRef,
  chapter7Ref,
  progressFillRef,
  skipRef,
  onDiscoverClick,
  onSkipClick,
}: HeroTypographyProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1520px] px-[6vw] lg:px-[7vw]">
      {/* Chapter 01: 0–13% Overlay (fades away completely before bottle emerges at 15%) */}
      <div
        ref={chapter1Ref}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pt-[var(--header-height)]"
      >
        <p className="text-eyebrow text-champagne mb-4">
          {PRODUCT_INFO.brand} · {PRODUCT_INFO.shortName}
        </p>
        <h1 className="text-hero-display font-light text-pearl-white max-w-3xl drop-shadow-[0_6px_30px_rgba(25,9,13,0.75)]">
          <span className="block">The Art of</span>
          <span className="block italic font-normal text-rose-silk">
            Everyday Elegance.
          </span>
        </h1>
        <div className="mt-10">
          <ScrollIndicator />
        </div>
      </div>

      {/* Chapters 02–06: Subtle unobtrusive bottom-left chapter whisper */}
      <div
        ref={chapterWhisperRef}
        style={{ opacity: 0 }}
        className="absolute bottom-8 left-[6vw] lg:left-[7vw] flex items-center gap-4 text-pearl-white/90"
      >
        <span className="h-[1px] w-8 bg-champagne/70" />
        <span
          ref={chapterTitleRef}
          className="text-xs uppercase tracking-[0.24em] text-pearl-white/90 drop-shadow-[0_2px_10px_rgba(25,9,13,0.8)]"
        >
          02 · The Grand Reveal
        </span>
      </div>

      {/* Chapter 07: 85–100% Left Negative Space Signature Reveal (below protected header) */}
      <div
        ref={chapter7Ref}
        style={{ opacity: 0 }}
        className="absolute inset-y-0 left-[6vw] right-[6vw] sm:right-auto lg:left-[7vw] flex flex-col justify-end pb-14 sm:justify-center sm:pt-[var(--header-height)] sm:pb-0 sm:max-w-[44vw] lg:max-w-[38vw]"
      >
        <div className="rounded-[2px] bg-pearl-white/80 sm:bg-transparent backdrop-blur-[4px] sm:backdrop-blur-none p-5 sm:p-0 border border-deep-burgundy/10 sm:border-none">
          <p className="text-eyebrow text-glora-magenta mb-2">
            {PRODUCT_INFO.brand}
          </p>
          <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-deep-burgundy leading-[1.04]">
            {PRODUCT_INFO.shortName}
          </p>
          <p className="font-serif italic text-xl sm:text-2xl text-chocolate-rose mt-3">
            {PRODUCT_INFO.tagline}
          </p>
          <p className="text-xs uppercase tracking-[0.24em] text-deep-burgundy/75 mt-4">
            {PRODUCT_INFO.volume}
          </p>
          <div className="mt-7 pointer-events-auto">
            <LuxuryButton
              variant="burgundy"
              onClick={onDiscoverClick}
              ariaLabel="Discover Glora product story"
            >
              Discover Glora
            </LuxuryButton>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Progress & Skip Intro */}
      <div className="absolute bottom-7 right-[6vw] lg:right-[7vw] flex items-center gap-4 pb-safe">
        <div
          aria-hidden="true"
          className="hidden sm:block h-[2px] w-24 overflow-hidden bg-champagne/25"
        >
          <span
            ref={progressFillRef}
            style={{ transform: "scaleX(0)" }}
            className="block h-full w-full origin-left bg-champagne will-change-transform"
          />
        </div>
        <button
          ref={skipRef}
          type="button"
          onClick={onSkipClick}
          className="pointer-events-auto rounded-[2px] border border-champagne/45 bg-midnight-burgundy/60 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-pearl-white backdrop-blur-xs transition-colors hover:bg-champagne hover:text-midnight-burgundy cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
