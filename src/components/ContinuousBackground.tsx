"use client";

import React, { useImperativeHandle, useRef } from "react";

interface PaletteStop {
  at: number;
  rgb: [number, number, number];
}

const STOPS: PaletteStop[] = [
  { at: 0.0, rgb: [41, 11, 22] },     // Deep burgundy (Brand Story)
  { at: 0.22, rgb: [78, 30, 41] },    // Rose bronze / lychee warmth (Fragrance)
  { at: 0.45, rgb: [249, 229, 237] }, // Soft luminous blush (Benefits)
  { at: 0.68, rgb: [255, 249, 243] }, // Warm pearl white (Ingredients)
  { at: 0.88, rgb: [247, 238, 232] }, // Elegant ivory (How to Use)
  { at: 1.0, rgb: [248, 239, 232] },  // Studio champagne ivory
];

export function interpolatePaletteColor(progress: number): string {
  const p = Math.max(0, Math.min(1, progress));
  let s0 = STOPS[0];
  let s1 = STOPS[STOPS.length - 1];
  for (let i = 0; i < STOPS.length - 1; i += 1) {
    if (p >= STOPS[i].at && p <= STOPS[i + 1].at) {
      s0 = STOPS[i];
      s1 = STOPS[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, s1.at - s0.at);
  const t = (p - s0.at) / span;
  const r = Math.round(s0.rgb[0] + (s1.rgb[0] - s0.rgb[0]) * t);
  const g = Math.round(s0.rgb[1] + (s1.rgb[1] - s0.rgb[1]) * t);
  const b = Math.round(s0.rgb[2] + (s1.rgb[2] - s0.rgb[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export interface ContinuousBackgroundHandle {
  setProgress: (progress: number) => void;
}

export const ContinuousBackground = React.forwardRef<ContinuousBackgroundHandle>(
  function ContinuousBackground(_, ref) {
    const bgRef = useRef<HTMLDivElement | null>(null);
    const lastColorRef = useRef("");

    useImperativeHandle(ref, () => ({
      setProgress: (progress: number) => {
        const col = interpolatePaletteColor(progress);
        if (bgRef.current && col !== lastColorRef.current) {
          lastColorRef.current = col;
          bgRef.current.style.backgroundColor = col;
        }
      },
    }));

    return (
      <div
        ref={bgRef}
        aria-hidden="true"
        style={{ backgroundColor: "rgb(41, 11, 22)" }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="silk-sheen absolute inset-0 opacity-65" />
      </div>
    );
  }
);
