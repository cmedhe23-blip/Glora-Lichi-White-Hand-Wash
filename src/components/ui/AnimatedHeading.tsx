"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedHeadingProps {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  italicIndex?: number;
}

export function AnimatedHeading({
  lines,
  as: Tag = "h2",
  className = "",
  italicIndex,
}: AnimatedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const lineEls = el.querySelectorAll<HTMLElement>("[data-heading-line]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineEls,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion, lines]);

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-1">
          <span
            data-heading-line
            className={`block will-change-transform ${
              italicIndex === i ? "italic font-light" : ""
            }`}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
