import type { StorySectionKey } from "@/data/product";
import type { AnchorPositionMap } from "@/hooks/useProductPosition";

export interface BottleScrollFrame {
  activeKey: StorySectionKey;
  /** 0..1 visibility of Benefits leader-line annotations */
  benefitsAnnotationsOpacity: number;
  /** Normalized 0..1 position across story journey for continuous background */
  storyRatio: number;
  bottle: {
    centerX: number;
    centerY: number;
    heightPx: number;
    scale: number;
    rotationZ: number;
    /** Subtle 2.5D inward perspective yaw (-7..+7 deg) facing the reading panel */
    rotationY: number;
    /** Dynamic glass light sheen offset (-1..+1) during lateral arcs */
    sheenShift: number;
    shadowOpacity: number;
    shadowScale: number;
  };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/** Quintic smootherstep (C2 continuous: zero velocity AND zero acceleration at endpoints) */
function smootherstep(t: number): number {
  const c = clamp01(t);
  return c * c * c * (c * (c * 6 - 15) + 10);
}

function quadraticBezier(p0: number, p1: number, p2: number, t: number): number {
  const u = 1 - t;
  return u * u * p0 + 2 * u * t * p1 + t * t * p2;
}

const INWARD_YAW: Record<StorySectionKey, number> = {
  brand: -6.5,       // Bottle on right -> faces gently left toward copy
  fragrance: 6.5,    // Bottle on left -> faces gently right toward copy
  benefits: 0,       // Centered
  ingredients: -5.5, // Bottle on right -> faces gently left toward copy
  ritual: 5.5,       // Bottle on left -> faces gently right toward copy
};

interface HandoffStartRect {
  centerX: number;
  centerY: number;
  height: number;
}

/**
 * Evaluates bottle pose along natural vertical scroll using actual measured section
 * scrollY centers. Holds the bottle steady beside each writing panel while centered,
 * then arcs smoothly across the vertical margin gap between sections.
 */
export function evaluateContinuousJourney(
  scrollY: number,
  heroUnstickY: number,
  anchors: AnchorPositionMap,
  handoffStart: HandoffStartRect,
  vw: number,
  vh: number
): BottleScrollFrame {
  const keys: StorySectionKey[] = [
    "brand",
    "fragrance",
    "benefits",
    "ingredients",
    "ritual",
  ];

  const firstY = anchors.brand.sectionCenterScrollY;
  const lastY = anchors.ritual.sectionCenterScrollY;
  const storyRatio = clamp01(
    (scrollY - heroUnstickY) / Math.max(1, lastY - heroUnstickY)
  );

  // 1. Entry bridge from frame-0720 handoff -> Brand Story center
  if (scrollY <= firstY) {
    const t = smootherstep(
      clamp01((scrollY - heroUnstickY) / Math.max(1, firstY - heroUnstickY))
    );
    const scaleDip = 1 - Math.sin(t * Math.PI) * 0.04;
    const isMobile = vw < 768;
    const midCtrlX = isMobile ? vw * 0.62 : (handoffStart.centerX + anchors.brand.centerX) * 0.5;
    const midCtrlY = Math.min(handoffStart.centerY, anchors.brand.centerY) - vh * 0.025;

    return {
      activeKey: "brand",
      benefitsAnnotationsOpacity: 0,
      storyRatio,
      bottle: {
        centerX: quadraticBezier(handoffStart.centerX, midCtrlX, anchors.brand.centerX, t),
        centerY: quadraticBezier(handoffStart.centerY, midCtrlY, anchors.brand.centerY, t),
        heightPx: handoffStart.height + (anchors.brand.heightPx - handoffStart.height) * t,
        scale: scaleDip,
        rotationZ: anchors.brand.rotationDeg * t,
        rotationY: INWARD_YAW.brand * t,
        sheenShift: Math.sin(t * Math.PI) * 0.65,
        shadowOpacity: 0.34,
        shadowScale: 1,
      },
    };
  }

  const isMobile = vw < 768;

  // 2. Travel between consecutive sections with velvety C2 hold-arc-hold rhythm
  for (let i = 0; i < keys.length - 1; i += 1) {
    const fromKey = keys[i];
    const toKey = keys[i + 1];
    const fromA = anchors[fromKey];
    const toA = anchors[toKey];

    if (scrollY <= toA.sectionCenterScrollY) {
      const segT = clamp01(
        (scrollY - fromA.sectionCenterScrollY) /
          Math.max(1, toA.sectionCenterScrollY - fromA.sectionCenterScrollY)
      );

      // Hold gently beside writing panel while scrolling through copy, then glide across seam
      const moveT = smootherstep(clamp01((segT - 0.18) / 0.64));

      // Gentle silk float breath during hold + buoyant arc lift at midpoint
      const arcSin = Math.sin(moveT * Math.PI);
      const scale = 1 - (isMobile ? 0.04 : 0.05) * arcSin;
      const microBreathY = Math.sin(segT * Math.PI * 2) * (vh * 0.008);
      const arcLiftPx = -(isMobile ? 0.016 : 0.032) * vh * arcSin;

      const midCtrlX = vw * 0.5;
      const midCtrlY =
        isMobile && toKey === "benefits"
          ? Math.max(fromA.centerY, toA.centerY) + vh * 0.015
          : Math.min(fromA.centerY, toA.centerY) - vh * (isMobile ? 0.014 : 0.03);

      const centerX = quadraticBezier(fromA.centerX, midCtrlX, toA.centerX, moveT);
      const centerY =
        quadraticBezier(fromA.centerY, midCtrlY, toA.centerY, moveT) + arcLiftPx + microBreathY;
      const heightPx = fromA.heightPx + (toA.heightPx - fromA.heightPx) * moveT;
      const rotationZ =
        fromA.rotationDeg + (toA.rotationDeg - fromA.rotationDeg) * moveT;
      const rotationY =
        INWARD_YAW[fromKey] + (INWARD_YAW[toKey] - INWARD_YAW[fromKey]) * moveT;

      // Benefits annotations only visible while settled at Benefits (disappearing before Ingredients)
      let benefitsAnnotationsOpacity = 0;
      if (toKey === "benefits" && segT >= 0.72) {
        benefitsAnnotationsOpacity = clamp01((segT - 0.72) / 0.16);
      } else if (fromKey === "benefits" && segT <= 0.24) {
        benefitsAnnotationsOpacity = clamp01(1 - segT / 0.18);
      }

      const activeKey = moveT < 0.5 ? fromKey : toKey;
      return {
        activeKey,
        benefitsAnnotationsOpacity,
        storyRatio,
        bottle: {
          centerX,
          centerY,
          heightPx,
          scale,
          rotationZ,
          rotationY,
          sheenShift: (moveT * 2 - 1) * arcSin,
          shadowOpacity: 0.36 - arcSin * 0.12,
          shadowScale: 1 + arcSin * 0.08,
        },
      };
    }
  }

  // 3. Settled at How to Use (before docking for Studio & Ending)
  const ritual = anchors.ritual;
  return {
    activeKey: "ritual",
    benefitsAnnotationsOpacity: 0,
    storyRatio: 1,
    bottle: {
      centerX: ritual.centerX,
      centerY: ritual.centerY,
      heightPx: ritual.heightPx,
      scale: 1,
      rotationZ: ritual.rotationDeg,
      rotationY: INWARD_YAW.ritual,
      sheenShift: 0,
      shadowOpacity: 0.36,
      shadowScale: 1,
    },
  };
}
