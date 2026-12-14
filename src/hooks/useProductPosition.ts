"use client";

import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  STORY_ANCHORS,
  type StoryAnchorReference,
  type StorySectionKey,
} from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS } from "@/data/productAssets";

export interface MeasuredAnchorPose {
  key: StorySectionKey;
  centerX: number;
  centerY: number;
  heightPx: number;
  widthPx: number;
  rotationDeg: number;
  /** Document scrollY where this section is centered in viewport */
  sectionCenterScrollY: number;
}

export type AnchorPositionMap = Record<StorySectionKey, MeasuredAnchorPose>;

const MIN_DESKTOP_GAP = 64;
const MIN_TABLET_GAP = 32;
const MIN_MOBILE_GAP = 14;

function measureAnchor(
  ref: StoryAnchorReference,
  headerH: number,
  vw: number,
  vh: number
): MeasuredAnchorPose | null {
  const sectionEl = document.getElementById(ref.sectionId);
  const anchorEl = document.querySelector<HTMLElement>(
    `[data-product-anchor="${ref.key}"]`
  );
  if (!sectionEl || !anchorEl) return null;

  const sRect = sectionEl.getBoundingClientRect();
  const aRect = anchorEl.getBoundingClientRect();
  const scrollY = window.scrollY;
  const isMobile = vw < 768;

  // Document scrollY that places this section's vertical midpoint comfortably below header
  const docTop = sRect.top + scrollY;
  const usableTopOffset = headerH + (vh - headerH) * 0.5;
  const sectionCenterScrollY = Math.max(
    0,
    docTop + sRect.height * 0.5 - usableTopOffset
  );

  const aspect = PRODUCT_ASSET_DIMENSIONS.aspectRatio;
  const rad = Math.abs((ref.rotationDeg * Math.PI) / 180);
  const contentEls = sectionEl.querySelectorAll<HTMLElement>(
    "[data-protected-content]"
  );

  // Strict top boundary when content sits centered above bottle (Benefits section)
  let benefitsSafeTop = headerH + 24;
  if (ref.textSide === "center" && contentEls[0]) {
    const headingBottomRel = contentEls[0].getBoundingClientRect().bottom - sRect.top;
    const headingBottomInViewport = usableTopOffset + (headingBottomRel - sRect.height * 0.5);
    benefitsSafeTop = Math.max(benefitsSafeTop, headingBottomInViewport + (isMobile ? 22 : 30));
  }

  if (isMobile) {
    // Mobile (< 768px, iOS/Android): bold sculpted side-lane or centered Benefits bottle with verified clearance
    let minLaneX = 10;
    let maxLaneX = vw - 10;
    let maxAllowedW = vw * 0.4;

    if (ref.textSide === "left") {
      contentEls.forEach((cEl) => {
        const cRect = cEl.getBoundingClientRect();
        minLaneX = Math.max(minLaneX, cRect.right + MIN_MOBILE_GAP);
      });
      maxAllowedW = Math.max(76, maxLaneX - minLaneX);
    } else if (ref.textSide === "right") {
      contentEls.forEach((cEl) => {
        const cRect = cEl.getBoundingClientRect();
        maxLaneX = Math.min(maxLaneX, cRect.left - MIN_MOBILE_GAP);
      });
      maxAllowedW = Math.max(76, maxLaneX - minLaneX);
    } else {
      maxAllowedW = Math.min(vw * 0.46, 185);
    }

    const desiredH = ref.textSide === "center" ? vh * 0.34 : vh * 0.35;
    const maxHFromWidth = maxAllowedW / (aspect * Math.cos(rad) + Math.sin(rad));
    const maxAvailVertH =
      ref.textSide === "center"
        ? Math.max(160, vh - 24 - benefitsSafeTop)
        : Math.max(180, vh - headerH - 56);

    const heightPx = Math.max(150, Math.min(desiredH, maxAvailVertH, maxHFromWidth));
    const widthPx = heightPx * aspect;

    const laneCenterX =
      ref.textSide === "center"
        ? vw * 0.5
        : (minLaneX + maxLaneX) * 0.5;
    const centerX = Math.max(
      widthPx / 2 + 8,
      Math.min(vw - widthPx / 2 - 8, laneCenterX)
    );

    const centerY =
      ref.textSide === "center"
        ? benefitsSafeTop + heightPx * 0.5
        : Math.max(
            headerH + heightPx / 2 + 16,
            Math.min(vh - heightPx / 2 - 20, headerH + (vh - headerH) * 0.48)
          );

    return {
      key: ref.key,
      centerX,
      centerY,
      heightPx,
      widthPx,
      rotationDeg: ref.rotationDeg * 0.85,
      sectionCenterScrollY,
    };
  }

  // Desktop & Tablet (>= 768px) measurement
  const desiredH = (ref.heightVh / 100) * vh;
  const maxViewportH =
    ref.textSide === "center"
      ? Math.max(210, vh - 26 - benefitsSafeTop)
      : Math.max(240, vh - headerH - 44);

  const minGap = vw >= 1024 ? MIN_DESKTOP_GAP : MIN_TABLET_GAP;
  let maxAllowedW = Math.max(120, aRect.width - 16);
  const anchorCenterX = aRect.left + aRect.width / 2;

  if (ref.textSide !== "center") {
    contentEls.forEach((cEl) => {
      const cRect = cEl.getBoundingClientRect();
      if (ref.textSide === "left") {
        const minAllowedLeft = cRect.right + minGap;
        const halfAvail = Math.max(70, anchorCenterX - minAllowedLeft);
        maxAllowedW = Math.min(maxAllowedW, halfAvail * 2);
      } else if (ref.textSide === "right") {
        const maxAllowedRight = cRect.left - minGap;
        const halfAvail = Math.max(70, maxAllowedRight - anchorCenterX);
        maxAllowedW = Math.min(maxAllowedW, halfAvail * 2);
      }
    });
  }

  const maxHFromWidth = maxAllowedW / (aspect * Math.cos(rad) + Math.sin(rad));
  const heightPx = Math.max(
    210,
    Math.min(desiredH, maxViewportH, maxHFromWidth)
  );
  const widthPx = heightPx * aspect;

  const targetCenterY =
    ref.textSide === "center"
      ? benefitsSafeTop + heightPx * 0.5
      : Math.max(
          headerH + heightPx / 2 + 20,
          Math.min(vh - heightPx / 2 - 20, (ref.fallbackYPct / 100) * vh)
        );

  const centerX = Math.max(
    widthPx / 2 + 16,
    Math.min(vw - widthPx / 2 - 16, anchorCenterX)
  );

  return {
    key: ref.key,
    centerX,
    centerY: targetCenterY,
    heightPx,
    widthPx,
    rotationDeg: ref.rotationDeg,
    sectionCenterScrollY,
  };
}

export function useProductPosition(
  containerRef: React.RefObject<HTMLElement | null>,
  enabled: boolean
): AnchorPositionMap | null {
  const [positions, setPositions] = useState<AnchorPositionMap | null>(null);

  const measureAll = useCallback(() => {
    if (!enabled || !containerRef.current) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight || 1;
    const headerStr = getComputedStyle(document.documentElement)
      .getPropertyValue("--header-height")
      .trim();
    const headerH = parseFloat(headerStr) || (vw >= 1024 ? 80 : 64);

    const nextMap = {} as AnchorPositionMap;
    for (const ref of STORY_ANCHORS) {
      const m = measureAnchor(ref, headerH, vw, vh);
      if (!m) return;
      nextMap[ref.key] = m;
    }
    setPositions(nextMap);
  }, [containerRef, enabled]);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measureAll);
    };

    scheduleMeasure();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleMeasure).catch(() => {});
    }

    const ro = new ResizeObserver(scheduleMeasure);
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("orientationchange", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure);
    ScrollTrigger.addEventListener("refresh", scheduleMeasure);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("orientationchange", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      ScrollTrigger.removeEventListener("refresh", scheduleMeasure);
    };
  }, [containerRef, enabled, measureAll]);

  return positions;
}
