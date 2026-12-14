"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HERO_CHAPTERS,
  PRODUCT_INFO,
  TOTAL_HERO_FRAMES,
} from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS, productAssets } from "@/data/productAssets";
import {
  computeCoverDrawRect,
  getActiveChapter,
  getFrame720BottleViewportRect,
  getSceneFocalX,
  progressToFrameIndex,
} from "@/animations/heroTimeline";
import { frameSrc, useFrameSequence } from "@/hooks/useFrameSequence";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { FrameCanvas, FrameCanvasHandle } from "./FrameCanvas";
import { HeroTypography } from "./HeroTypography";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CinematicHeroProps {
  onHandoffActiveChange?: (active: boolean) => void;
}

export function CinematicHero({ onHandoffActiveChange }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<FrameCanvasHandle | null>(null);
  const backdropLayerRef = useRef<HTMLDivElement | null>(null);
  const handoffBottleRef = useRef<HTMLDivElement | null>(null);
  const silkWipeRef = useRef<HTMLDivElement | null>(null);

  const chapter1Ref = useRef<HTMLDivElement | null>(null);
  const chapterWhisperRef = useRef<HTMLDivElement | null>(null);
  const chapterTitleRef = useRef<HTMLSpanElement | null>(null);
  const chapter7Ref = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLSpanElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);

  const lastProgressRef = useRef(0);
  const lastFrameRef = useRef(1);
  const lastDrawnFrameRef = useRef(0);
  const heroBrightRef = useRef(false);
  const handoffDoneRef = useRef(false);

  const [heroBright, setHeroBright] = useState(false);
  const [reducedChapterIdx, setReducedChapterIdx] = useState(0);

  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const drawCurrent = useCallback(
    (img: HTMLImageElement | null, progress: number, frame: number) => {
      if (!img) return;
      lastDrawnFrameRef.current = frame;
      canvasRef.current?.drawImage(img, progress);
    },
    []
  );

  const { firstFrameReady, requestFrame, getNearestFrame } = useFrameSequence(
    !reducedMotion
  );

  // Paint initial frame 0001 once decoded
  useEffect(() => {
    if (!firstFrameReady || reducedMotion) return;
    const img = getNearestFrame(lastFrameRef.current);
    drawCurrent(img, lastProgressRef.current, lastFrameRef.current);
  }, [drawCurrent, firstFrameReady, getNearestFrame, reducedMotion]);

  const positionHandoffBottle = useCallback(() => {
    const bottleEl = handoffBottleRef.current;
    const bgEl = backdropLayerRef.current;
    if (!bottleEl || !bgEl) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = getFrame720BottleViewportRect(vw, vh);

    bottleEl.style.left = `${rect.centerX}px`;
    bottleEl.style.top = `${rect.centerY}px`;
    bottleEl.style.height = `${rect.height}px`;
    bottleEl.style.width = `${rect.height * PRODUCT_ASSET_DIMENSIONS.aspectRatio}px`;

    const focalX = getSceneFocalX(1, vw / Math.max(1, vh));
    const cover = computeCoverDrawRect(vw, vh, focalX);
    bgEl.style.left = `${cover.dx}px`;
    bgEl.style.top = `${cover.dy}px`;
    bgEl.style.width = `${cover.dw}px`;
    bgEl.style.height = `${cover.dh}px`;
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    positionHandoffBottle();
    window.addEventListener("resize", positionHandoffBottle, { passive: true });
    return () => window.removeEventListener("resize", positionHandoffBottle);
  }, [positionHandoffBottle, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const dir: 1 | -1 = p >= lastProgressRef.current ? 1 : -1;
        lastProgressRef.current = p;

        const targetFrame = progressToFrameIndex(p);
        lastFrameRef.current = targetFrame;
        requestFrame(targetFrame, dir);

        const img = getNearestFrame(targetFrame);
        drawCurrent(img, p, targetFrame);

        // Chapter 01 disappears completely before bottle emerges at 15%
        if (chapter1Ref.current) {
          const c1 = p <= 0.08 ? 1 : p >= 0.13 ? 0 : 1 - (p - 0.08) / 0.05;
          chapter1Ref.current.style.opacity = String(c1);
        }

        const activeChap = getActiveChapter(p);
        if (chapterWhisperRef.current && chapterTitleRef.current) {
          const showWhisper = p >= 0.155 && p <= 0.835;
          chapterWhisperRef.current.style.opacity = showWhisper ? "1" : "0";
          chapterTitleRef.current.textContent = `${activeChap.number} · ${activeChap.title}`;
        }

        if (chapter7Ref.current) {
          const c7 = p <= 0.85 ? 0 : p >= 0.91 ? 1 : (p - 0.85) / 0.06;
          chapter7Ref.current.style.opacity = String(c7);
          chapter7Ref.current.style.transform = `translate3d(0, ${(1 - c7) * 16}px, 0)`;
          chapter7Ref.current.style.pointerEvents = c7 > 0.35 ? "auto" : "none";
        }

        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        if (skipRef.current) {
          const hideSkip = p >= 0.86;
          skipRef.current.style.opacity = hideSkip ? "0" : "1";
          skipRef.current.style.pointerEvents = hideSkip ? "none" : "auto";
        }

        const nextBright = p >= 0.81 && p < 0.992;
        if (nextBright !== heroBrightRef.current) {
          heroBrightRef.current = nextBright;
          setHeroBright(nextBright);
        }

        // Non-dip seamless handoff:
        // 1. Introduce independent glora-product-main cleanly over frame 720 (0.94..0.965)
        // 2. Simultaneously crossfade clean backdrop plate underneath (0.96..0.985) so bottle never dips or disappears
        // 3. Hand off directly to PersistentProduct at p >= 0.994
        const bottleIn = p <= 0.94 ? 0 : p >= 0.965 ? 1 : (p - 0.94) / 0.025;
        const backdropIn = p <= 0.955 ? 0 : p >= 0.985 ? 1 : (p - 0.955) / 0.03;

        if (backdropLayerRef.current) {
          backdropLayerRef.current.style.opacity = String(backdropIn);
        }

        const handedOff = p >= 0.994;
        if (handoffBottleRef.current) {
          handoffBottleRef.current.style.opacity = handedOff
            ? "0"
            : String(bottleIn);
        }

        if (silkWipeRef.current) {
          const wipe = p <= 0.97 ? 0 : (p - 0.97) / 0.03;
          silkWipeRef.current.style.opacity = String(wipe * 0.42);
        }

        if (handedOff !== handoffDoneRef.current) {
          handoffDoneRef.current = handedOff;
          onHandoffActiveChange?.(handedOff);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [drawCurrent, getNearestFrame, onHandoffActiveChange, reducedMotion, requestFrame]);

  const handleDiscover = () => {
    scrollTo("#brand-story");
  };

  if (reducedMotion) {
    const current = HERO_CHAPTERS[reducedChapterIdx];
    return (
      <section
        id="experience"
        data-nav-tone={reducedChapterIdx === 6 ? "light" : "dark"}
        className="relative min-h-[100dvh] w-full overflow-hidden bg-midnight-burgundy flex flex-col justify-between pt-[calc(var(--header-height)+2rem)] pb-12 px-[6vw] lg:px-[7vw]"
      >
        <div className="absolute inset-0">
          <Image
            src={frameSrc(current.sampleFrame)}
            alt={`Glora Lichi White Hand Wash — ${current.title}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight-burgundy/80 via-midnight-burgundy/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1520px] my-auto py-12">
          <p className="text-eyebrow text-champagne mb-3">
            {current.number} · {current.title}
          </p>
          <h1 className="text-hero-display font-light text-pearl-white max-w-2xl">
            The Art of <span className="italic">Everyday Elegance.</span>
          </h1>
          <p className="text-editorial-body text-pearl-white/85 max-w-md mt-4">
            {PRODUCT_INFO.name} · {PRODUCT_INFO.tagline} · {PRODUCT_INFO.volume}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <LuxuryButton variant="ivory" onClick={handleDiscover}>
              Discover Glora
            </LuxuryButton>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1520px] flex flex-wrap gap-2">
          {HERO_CHAPTERS.map((chap, idx) => (
            <button
              key={chap.id}
              type="button"
              onClick={() => setReducedChapterIdx(idx)}
              className={`px-3.5 py-2 text-xs uppercase tracking-[0.18em] border rounded-[2px] transition-colors cursor-pointer ${
                idx === reducedChapterIdx
                  ? "border-champagne bg-champagne text-midnight-burgundy"
                  : "border-champagne/40 bg-midnight-burgundy/60 text-pearl-white hover:border-champagne"
              }`}
            >
              {chap.number} {chap.title}
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-nav-tone="dark"
      data-hero-bright={heroBright ? "true" : "false"}
      aria-label="Glora Lichi White Hand Wash Cinematic Experience"
      className="relative w-full h-[600vh] md:h-[900vh] bg-midnight-burgundy"
    >
      <LoadingScreen visible={!firstFrameReady} />

      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <FrameCanvas ref={canvasRef} initialFrameReady={firstFrameReady} />

        {/* Bottle-free backdrop plate */}
        <div
          ref={backdropLayerRef}
          style={{ opacity: 0 }}
          aria-hidden="true"
          className="pointer-events-none absolute will-change-transform"
        >
          <Image
            src={productAssets.finalBackdrop}
            alt=""
            fill
            sizes="100vw"
            className="object-fill"
          />
        </div>

        {/* Independent main product bottle aligned to exact frame-720 coordinates */}
        <div
          ref={handoffBottleRef}
          style={{
            opacity: 0,
            transform: "translate(-50%, -50%)",
          }}
          aria-hidden="true"
          className="pointer-events-none absolute z-10 will-change-transform"
        >
          <Image
            src={productAssets.main}
            alt=""
            fill
            sizes="(max-width: 768px) 42vw, 24vw"
            className="object-contain object-center drop-shadow-[0_18px_28px_rgba(41,11,22,0.22)] brightness-[0.98] saturate-[0.96]"
            priority
          />
        </div>

        <div
          ref={silkWipeRef}
          style={{ opacity: 0 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent via-chocolate-rose/40 to-deep-burgundy"
        />

        <HeroTypography
          chapter1Ref={chapter1Ref}
          chapterWhisperRef={chapterWhisperRef}
          chapterTitleRef={chapterTitleRef}
          chapter7Ref={chapter7Ref}
          progressFillRef={progressFillRef}
          skipRef={skipRef}
          onDiscoverClick={handleDiscover}
          onSkipClick={handleDiscover}
        />

        <span className="sr-only">
          Interactive {TOTAL_HERO_FRAMES}-frame scroll-controlled launch film for{" "}
          {PRODUCT_INFO.name}, {PRODUCT_INFO.volume}.
        </span>
      </div>
    </section>
  );
}
