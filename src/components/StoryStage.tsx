"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PRODUCT_ASSET_DIMENSIONS } from "@/data/productAssets";
import { getFrame720BottleViewportRect } from "@/animations/heroTimeline";
import { evaluateContinuousJourney } from "@/animations/productTimeline";
import { useProductPosition } from "@/hooks/useProductPosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useResponsiveAnimation } from "@/hooks/useResponsiveAnimation";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import {
  ContinuousBackground,
  ContinuousBackgroundHandle,
} from "./ContinuousBackground";
import { PersistentProduct } from "./PersistentProduct";
import { BrandStory } from "./sections/BrandStory";
import { LichiExperience } from "./sections/LichiExperience";
import { Benefits } from "./sections/Benefits";
import { Ingredients } from "./sections/Ingredients";
import { DailyRitual } from "./sections/DailyRitual";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface StoryStageProps {
  handoffReady: boolean;
  activeBenefitId: string | null;
  onSelectBenefit: (id: string | null) => void;
}

/**
 * Natural vertical-scrolling storytelling container (#story-stage) where sections
 * scroll smoothly while the single 2D bottle glides beside each writing panel
 * with frame-rate-independent exponential smoothing, 2.5D perspective, velocity lean,
 * and zero per-frame layout reflows or React re-renders.
 */
export function StoryStage({
  handoffReady,
  activeBenefitId,
  onSelectBenefit,
}: StoryStageProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<ContinuousBackgroundHandle | null>(null);

  const productWrapRef = useRef<HTMLDivElement | null>(null);
  const bottleBoxRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const hotspotsWrapRef = useRef<HTMLDivElement | null>(null);

  const [storyTone, setStoryTone] = useState<"dark" | "light">("dark");
  const [stageActive, setStageActive] = useState(false);
  const [benefitsMounted, setBenefitsMounted] = useState(false);
  const [benefitsInteractive, setBenefitsInteractive] = useState(false);

  const lastBenefitsMountedRef = useRef(false);
  const lastBenefitsActiveRef = useRef(false);
  const lastToneRef = useRef<"dark" | "light">("dark");
  const lastPinPhaseRef = useRef<"before" | "active" | "after">("before");

  const reducedMotion = useReducedMotion();
  const { width, height } = useResponsiveAnimation();
  const { getScrollY } = useSmoothScroll();

  // Active across Desktop, Tablet, Mobile & Android unless prefers-reduced-motion is enabled
  const useFlowJourney = !reducedMotion;
  const anchors = useProductPosition(outerRef, useFlowJourney);

  useEffect(() => {
    if (!useFlowJourney || !outerRef.current || !anchors) return;

    const vw = width || window.innerWidth;
    const vh = height || window.innerHeight;
    const f720 = getFrame720BottleViewportRect(vw, vh);

    // Fix bottle box dimensions ONCE outside the scroll loop to guarantee zero layout reflow
    const baseHeightPx = Math.max(120, anchors.brand.heightPx);
    const baseWidthPx = baseHeightPx * PRODUCT_ASSET_DIMENSIONS.aspectRatio;
    if (bottleBoxRef.current) {
      bottleBoxRef.current.style.height = `${baseHeightPx}px`;
      bottleBoxRef.current.style.width = `${baseWidthPx}px`;
    }

    const computeStageBounds = () => {
      const stageRect = outerRef.current?.getBoundingClientRect();
      if (!stageRect) {
        return { unstickY: 0, dockY: anchors.ritual.sectionCenterScrollY };
      }
      const topDoc = stageRect.top + window.scrollY;
      const bottomDoc = stageRect.bottom + window.scrollY;
      return {
        unstickY: topDoc - vh,
        // Dock cleanly at exact bottom flush (top === 0 when bottom === vh) -> zero-pixel jump!
        dockY: Math.max(anchors.ritual.sectionCenterScrollY, bottomDoc - vh),
      };
    };

    let { unstickY: cachedHeroUnstickY, dockY: cachedDockY } = computeStageBounds();

    // Seed initial pose from current scroll so first paint never jumps
    const initScrollY = getScrollY();
    const initState = evaluateContinuousJourney(
      initScrollY,
      cachedHeroUnstickY,
      anchors,
      { centerX: f720.centerX, centerY: f720.centerY, height: f720.height },
      vw,
      vh
    );

    let curX = initState.bottle.centerX;
    let curY = initState.bottle.centerY;
    let curScale = initState.bottle.scale * (initState.bottle.heightPx / baseHeightPx);
    let curRotZ = initState.bottle.rotationZ;
    let curRotY = initState.bottle.rotationY;
    let curSheen = initState.bottle.sheenShift;
    let curShadowOp = initState.bottle.shadowOpacity;
    let curShadowScale = initState.bottle.shadowScale;
    let curRatio = initState.storyRatio;
    let curHotspotOp = initState.benefitsAnnotationsOpacity;

    let targetVelLean = 0;
    let curVelLean = 0;
    let awake = true;

    const applyDOMPose = () => {
      const box = bottleBoxRef.current;
      const tilt = tiltRef.current;
      const sheen = sheenRef.current;
      const shadow = shadowRef.current;
      const hotspots = hotspotsWrapRef.current;
      const wrap = productWrapRef.current;
      if (!box || !wrap) return;

      bgRef.current?.setProgress(curRatio);

      box.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${(curRotZ + curVelLean).toFixed(3)}deg) scale(${curScale.toFixed(4)})`;

      if (tilt) {
        tilt.style.transform = `perspective(1400px) rotateY(${curRotY.toFixed(3)}deg)`;
      }

      if (sheen) {
        const intensity = Math.min(0.45, Math.abs(curSheen) * 0.5);
        sheen.style.opacity = intensity.toFixed(3);
        sheen.style.transform = `translate3d(${(curSheen * 28).toFixed(2)}%, 0, 0)`;
      }

      if (shadow) {
        shadow.style.opacity = curShadowOp.toFixed(3);
        shadow.style.transform = `translateX(-50%) scaleX(${curShadowScale.toFixed(4)})`;
      }

      if (hotspots) {
        hotspots.style.opacity = curHotspotOp.toFixed(3);
      }
    };

    const syncLogicalStates = (
      scrollY: number,
      storyRatio: number,
      benefitsOp: number
    ) => {
      const wrap = productWrapRef.current;
      if (!wrap) return;

      const nextTone: "dark" | "light" = storyRatio >= 0.36 ? "light" : "dark";
      if (nextTone !== lastToneRef.current) {
        lastToneRef.current = nextTone;
        setStoryTone(nextTone);
      }

      const bMounted = benefitsOp > 0.02;
      if (bMounted !== lastBenefitsMountedRef.current) {
        lastBenefitsMountedRef.current = bMounted;
        setBenefitsMounted(bMounted);
      }

      const bActive = benefitsOp >= 0.85;
      if (bActive !== lastBenefitsActiveRef.current) {
        lastBenefitsActiveRef.current = bActive;
        setBenefitsInteractive(bActive);
        if (!bActive) {
          onSelectBenefit(null);
        }
      }

      const phase: "before" | "active" | "after" =
        scrollY < cachedHeroUnstickY
          ? "before"
          : scrollY > cachedDockY
            ? "after"
            : "active";

      if (phase !== lastPinPhaseRef.current) {
        lastPinPhaseRef.current = phase;
        if (phase === "active") {
          wrap.style.position = "fixed";
          wrap.style.top = "0";
          wrap.style.bottom = "auto";
          wrap.style.height = "100dvh";
        } else if (phase === "after") {
          wrap.style.position = "absolute";
          wrap.style.top = "auto";
          wrap.style.bottom = "0";
          wrap.style.height = "100dvh";
        } else {
          wrap.style.position = "absolute";
          wrap.style.top = "0";
          wrap.style.bottom = "auto";
          wrap.style.height = "100dvh";
        }
      }
    };

    applyDOMPose();
    syncLogicalStates(initScrollY, curRatio, curHotspotOp);

    const tickerFn = (_time: number, deltaTimeMs: number) => {
      if (!awake) return;

      // Frame-rate-independent damping (~120Hz & ~60Hz behave identically)
      const dt = Math.min(0.05, Math.max(0.001, deltaTimeMs / 1000));
      const posAlpha = 1 - Math.exp(-20 * dt);
      const rotAlpha = 1 - Math.exp(-11 * dt);

      const scrollY = getScrollY();
      const targetState = evaluateContinuousJourney(
        scrollY,
        cachedHeroUnstickY,
        anchors,
        { centerX: f720.centerX, centerY: f720.centerY, height: f720.height },
        vw,
        vh
      );

      const tb = targetState.bottle;
      const targetScale = tb.scale * (tb.heightPx / baseHeightPx);

      curX += (tb.centerX - curX) * posAlpha;
      curY += (tb.centerY - curY) * posAlpha;
      curScale += (targetScale - curScale) * posAlpha;
      curRatio += (targetState.storyRatio - curRatio) * posAlpha;
      curHotspotOp += (targetState.benefitsAnnotationsOpacity - curHotspotOp) * posAlpha;

      curRotZ += (tb.rotationZ - curRotZ) * rotAlpha;
      curRotY += (tb.rotationY - curRotY) * rotAlpha;
      curSheen += (tb.sheenShift - curSheen) * rotAlpha;
      curShadowOp += (tb.shadowOpacity - curShadowOp) * rotAlpha;
      curShadowScale += (tb.shadowScale - curShadowScale) * rotAlpha;

      targetVelLean *= Math.exp(-8 * dt);
      curVelLean += (targetVelLean - curVelLean) * rotAlpha;

      applyDOMPose();
      syncLogicalStates(scrollY, targetState.storyRatio, curHotspotOp);

      const maxDiff =
        Math.abs(tb.centerX - curX) +
        Math.abs(tb.centerY - curY) +
        Math.abs(tb.rotationY - curRotY) * 4 +
        Math.abs(curVelLean) * 4 +
        Math.abs(targetState.benefitsAnnotationsOpacity - curHotspotOp) * 20;

      if (maxDiff < 0.08 && Math.abs(targetVelLean) < 0.01) {
        curX = tb.centerX;
        curY = tb.centerY;
        curScale = targetScale;
        curRotZ = tb.rotationZ;
        curRotY = tb.rotationY;
        curSheen = tb.sheenShift;
        curVelLean = 0;
        curHotspotOp = targetState.benefitsAnnotationsOpacity;
        applyDOMPose();
        awake = false;
      }
    };
    gsap.ticker.add(tickerFn);

    const onRefresh = () => {
      const nextBounds = computeStageBounds();
      cachedHeroUnstickY = nextBounds.unstickY;
      cachedDockY = nextBounds.dockY;
      awake = true;
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);

    const st = ScrollTrigger.create({
      trigger: outerRef.current,
      start: "top bottom",
      end: "bottom bottom",
      onEnter: () => {
        setStageActive(true);
        awake = true;
      },
      onLeaveBack: () => {
        setStageActive(false);
        awake = true;
      },
      onUpdate: (self) => {
        const vel = self.getVelocity();
        targetVelLean = Math.max(-2.2, Math.min(2.2, vel * 0.00065));
        awake = true;
      },
    });

    const onNativeScroll = () => {
      awake = true;
    };
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onNativeScroll);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(tickerFn);
      st.kill();
    };
  }, [anchors, getScrollY, height, onSelectBenefit, useFlowJourney, width]);

  if (!useFlowJourney) {
    return (
      <div id="story-stage" className="relative w-full">
        <BrandStory mode="stacked" />
        <LichiExperience mode="stacked" />
        <Benefits
          mode="stacked"
          activeBenefitId={activeBenefitId}
          onSelectBenefit={onSelectBenefit}
        />
        <Ingredients mode="stacked" />
        <DailyRitual mode="stacked" />
      </div>
    );
  }

  return (
    <div
      id="story-stage"
      ref={outerRef}
      data-nav-tone={storyTone}
      data-story-tone={storyTone}
      className="relative w-full"
    >
      {/* Continuous scroll-driven background sticky behind all 5 natural-scrolling sections */}
      <div className="sticky top-0 h-[100dvh] -mb-[100dvh] pointer-events-none z-0 overflow-hidden">
        <ContinuousBackground ref={bgRef} />
      </div>

      {/* Natural Vertical Scrolling Storytelling Sections */}
      <div className="relative z-10">
        <BrandStory mode="flow" />
        <LichiExperience mode="flow" />
        <Benefits
          mode="flow"
          activeBenefitId={activeBenefitId}
          onSelectBenefit={onSelectBenefit}
        />
        <Ingredients mode="flow" />
        <DailyRitual mode="flow" />
      </div>

      {/* Persistent 2D Travelling Bottle Layer (fixed through story, docked before #studio) */}
      <div
        ref={productWrapRef}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[100dvh] z-20 overflow-hidden"
      >
        <PersistentProduct
          boxRef={bottleBoxRef}
          tiltRef={tiltRef}
          sheenRef={sheenRef}
          shadowRef={shadowRef}
          hotspotsWrapRef={hotspotsWrapRef}
          visible={handoffReady || stageActive}
          benefitsMounted={benefitsMounted}
          benefitsInteractive={benefitsInteractive}
          activeBenefitId={activeBenefitId}
          onSelectBenefit={onSelectBenefit}
        />
      </div>
    </div>
  );
}
