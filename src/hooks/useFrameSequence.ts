"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TOTAL_HERO_FRAMES } from "@/data/product";

const MAX_DECODED_CACHE = 110;
const KEYFRAME_STRIDE = 12;
const MAX_IN_FLIGHT = 6;

export function frameSrc(index: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_HERO_FRAMES, Math.round(index)));
  return `/frames/glora/frame-${String(clamped).padStart(4, "0")}.webp`;
}

export interface FrameSequenceApi {
  firstFrameReady: boolean;
  hydratedRatio: number;
  requestFrame: (index: number, direction?: 1 | -1) => void;
  getNearestFrame: (index: number) => HTMLImageElement | null;
}

export function useFrameSequence(enabled: boolean): FrameSequenceApi {
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const lastUsedRef = useRef<Map<number, number>>(new Map());
  const inFlightRef = useRef<Set<number>>(new Set());
  const queueRef = useRef<number[]>([]);
  const tickRef = useRef(0);
  const currentTargetRef = useRef(1);
  const mountedRef = useRef(true);
  const pumpRef = useRef<() => void>(() => {});

  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [hydratedRatio, setHydratedRatio] = useState(0);

  const evictIfNeeded = useCallback((anchor: number) => {
    const cache = cacheRef.current;
    if (cache.size <= MAX_DECODED_CACHE) return;

    const entries: Array<[number, number]> = [];
    for (const key of cache.keys()) {
      if (key === 1 || key === TOTAL_HERO_FRAMES) continue;
      const dist = Math.abs(key - anchor);
      const lastUsed = lastUsedRef.current.get(key) ?? 0;
      const score = dist * 2 - (tickRef.current - lastUsed) * 0.25;
      entries.push([key, score]);
    }
    entries.sort((a, b) => b[1] - a[1]);

    while (cache.size > MAX_DECODED_CACHE && entries.length > 0) {
      const [evictKey] = entries.shift()!;
      const img = cache.get(evictKey);
      if (img) {
        img.src = "";
      }
      cache.delete(evictKey);
      lastUsedRef.current.delete(evictKey);
    }
  }, []);

  const pumpQueue = useCallback(() => {
    if (!mountedRef.current) return;

    while (
      inFlightRef.current.size < MAX_IN_FLIGHT &&
      queueRef.current.length > 0
    ) {
      const nextIndex = queueRef.current.shift()!;
      if (
        cacheRef.current.has(nextIndex) ||
        inFlightRef.current.has(nextIndex)
      ) {
        continue;
      }

      inFlightRef.current.add(nextIndex);
      const img = new Image();
      img.decoding = "async";

      const finalize = (success: boolean) => {
        inFlightRef.current.delete(nextIndex);
        if (!mountedRef.current) return;

        if (success) {
          tickRef.current += 1;
          cacheRef.current.set(nextIndex, img);
          lastUsedRef.current.set(nextIndex, tickRef.current);
          evictIfNeeded(currentTargetRef.current);

          if (nextIndex === 1) {
            setFirstFrameReady(true);
          }
          if (
            nextIndex === 1 ||
            nextIndex % KEYFRAME_STRIDE === 0 ||
            cacheRef.current.size <= 16
          ) {
            setHydratedRatio(
              Math.min(
                1,
                cacheRef.current.size / (TOTAL_HERO_FRAMES / KEYFRAME_STRIDE)
              )
            );
          }
        }
        pumpRef.current();
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          img
            .decode()
            .then(() => finalize(true))
            .catch(() => finalize(true));
        } else {
          finalize(true);
        }
      };
      img.onerror = () => finalize(false);
      img.src = frameSrc(nextIndex);
    }
  }, [evictIfNeeded]);

  useEffect(() => {
    pumpRef.current = pumpQueue;
  }, [pumpQueue]);

  const enqueue = useCallback(
    (indices: number[], prioritize = false) => {
      const pending = indices.filter(
        (idx) =>
          idx >= 1 &&
          idx <= TOTAL_HERO_FRAMES &&
          !cacheRef.current.has(idx) &&
          !inFlightRef.current.has(idx)
      );
      if (pending.length === 0) return;

      if (prioritize) {
        const set = new Set(pending);
        queueRef.current = [
          ...pending,
          ...queueRef.current.filter((item) => !set.has(item)),
        ];
      } else {
        const existing = new Set(queueRef.current);
        for (const idx of pending) {
          if (!existing.has(idx)) {
            queueRef.current.push(idx);
            existing.add(idx);
          }
        }
      }
      pumpQueue();
    },
    [pumpQueue]
  );

  useEffect(() => {
    mountedRef.current = true;
    const cache = cacheRef.current;
    const inFlight = inFlightRef.current;

    if (!enabled) return;

    enqueue([1, TOTAL_HERO_FRAMES], true);

    const keyframes: number[] = [];
    for (let i = 1; i <= TOTAL_HERO_FRAMES; i += KEYFRAME_STRIDE) {
      keyframes.push(i);
    }
    enqueue(keyframes, false);

    return () => {
      mountedRef.current = false;
      queueRef.current = [];
      inFlight.clear();
      cache.forEach((img) => {
        img.src = "";
      });
      cache.clear();
    };
  }, [enabled, enqueue]);

  const requestFrame = useCallback(
    (index: number, direction: 1 | -1 = 1) => {
      const clamped = Math.max(
        1,
        Math.min(TOTAL_HERO_FRAMES, Math.round(index))
      );
      currentTargetRef.current = clamped;
      tickRef.current += 1;

      if (cacheRef.current.has(clamped)) {
        lastUsedRef.current.set(clamped, tickRef.current);
      }

      const priorityList: number[] = [clamped];
      for (let step = 1; step <= 18; step += 1) {
        priorityList.push(clamped + step * direction);
      }
      for (let back = 1; back <= 6; back += 1) {
        priorityList.push(clamped - back * direction);
      }
      enqueue(priorityList, true);
    },
    [enqueue]
  );

  const getNearestFrame = useCallback((index: number): HTMLImageElement | null => {
    const clamped = Math.max(1, Math.min(TOTAL_HERO_FRAMES, Math.round(index)));
    const cache = cacheRef.current;

    const exact = cache.get(clamped);
    if (exact && exact.complete && exact.naturalWidth > 0) {
      lastUsedRef.current.set(clamped, tickRef.current);
      return exact;
    }

    for (let delta = 1; delta <= 120; delta += 1) {
      const ahead = cache.get(clamped + delta);
      if (ahead && ahead.complete && ahead.naturalWidth > 0) return ahead;
      const behind = cache.get(clamped - delta);
      if (behind && behind.complete && behind.naturalWidth > 0) return behind;
    }

    const fallback = cache.get(1);
    return fallback && fallback.complete && fallback.naturalWidth > 0
      ? fallback
      : null;
  }, []);

  return {
    firstFrameReady,
    hydratedRatio,
    requestFrame,
    getNearestFrame,
  };
}
