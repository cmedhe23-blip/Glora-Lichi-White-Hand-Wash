import {
  FRAME_720_BOTTLE,
  HERO_CHAPTERS,
  TOTAL_HERO_FRAMES,
  type HeroChapter,
} from "@/data/product";
import { PRODUCT_ASSET_DIMENSIONS } from "@/data/productAssets";

export const VIDEO_WIDTH = 1280;
export const VIDEO_HEIGHT = 720;
export const VIDEO_ASPECT = VIDEO_WIDTH / VIDEO_HEIGHT;

export function progressToFrameIndex(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Math.round(clamped * (TOTAL_HERO_FRAMES - 1)) + 1;
}

export function getActiveChapter(progress: number): HeroChapter {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = HERO_CHAPTERS.length - 1; i >= 0; i -= 1) {
    if (clamped >= HERO_CHAPTERS[i].startPct) {
      return HERO_CHAPTERS[i];
    }
  }
  return HERO_CHAPTERS[0];
}

/**
 * Computes scene-aware horizontal cover focus so portrait screens keep the bottle
 * visible during Chapter 07 (right-side composition) while centering Chapters 01-06.
 */
export function getSceneFocalX(progress: number, viewportAspect: number): number {
  if (viewportAspect >= VIDEO_ASPECT * 0.96) {
    return 0.5;
  }
  // Smoothly pan toward right-side bottle between 80% and 92% progress
  if (progress <= 0.8) return 0.5;
  if (progress >= 0.92) return 0.69;
  const t = (progress - 0.8) / 0.12;
  const smooth = t * t * (3 - 2 * t);
  return 0.5 + (0.69 - 0.5) * smooth;
}

export interface CoverDrawRect {
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

export function computeCoverDrawRect(
  vw: number,
  vh: number,
  focalX: number
): CoverDrawRect {
  const scale = Math.max(vw / VIDEO_WIDTH, vh / VIDEO_HEIGHT);
  const dw = VIDEO_WIDTH * scale;
  const dh = VIDEO_HEIGHT * scale;
  const dx = -(dw - vw) * focalX;
  const dy = -(dh - vh) * 0.5;
  return { dx, dy, dw, dh };
}

/**
 * Exact viewport coordinates of the bottle in frame-0720 under the same cover projection,
 * enabling a pixel-accurate handoff from the film frame to the independent bottle layer.
 */
export function getFrame720BottleViewportRect(vw: number, vh: number) {
  const focalX = getSceneFocalX(1, vw / Math.max(1, vh));
  const { dx, dy, dw, dh } = computeCoverDrawRect(vw, vh, focalX);
  const centerX = dx + (FRAME_720_BOTTLE.centerXPct / 100) * dw;
  const centerY = dy + (FRAME_720_BOTTLE.centerYPct / 100) * dh;
  const height = (FRAME_720_BOTTLE.heightPct / 100) * dh;
  const width = height * PRODUCT_ASSET_DIMENSIONS.aspectRatio;

  return {
    centerX,
    centerY,
    height,
    width,
    centerXPct: (centerX / Math.max(1, vw)) * 100,
    centerYPct: (centerY / Math.max(1, vh)) * 100,
  };
}
