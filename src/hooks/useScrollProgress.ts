"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useScrollProgress(
  triggerRef: React.RefObject<HTMLElement | null>,
  onProgress: (progress: number, direction: 1 | -1) => void,
  enabled = true
) {
  const callbackRef = useRef(onProgress);

  useEffect(() => {
    callbackRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    if (!enabled || !triggerRef.current) return;

    const st = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        callbackRef.current(self.progress, self.direction >= 0 ? 1 : -1);
      },
    });

    return () => st.kill();
  }, [enabled, triggerRef]);
}
