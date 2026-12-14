"use client";

import React, { useEffect, useImperativeHandle, useRef } from "react";
import { computeCoverDrawRect, getSceneFocalX } from "@/animations/heroTimeline";

export interface FrameCanvasHandle {
  drawImage: (img: HTMLImageElement | null, progress: number) => void;
  resize: () => void;
}

interface FrameCanvasProps {
  initialFrameReady: boolean;
}

export const FrameCanvas = React.forwardRef<FrameCanvasHandle, FrameCanvasProps>(
  function FrameCanvas({ initialFrameReady }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const lastImgRef = useRef<HTMLImageElement | null>(null);
    const lastProgressRef = useRef(0);

    const lastViewportWRef = useRef(0);

    const paint = (img: HTMLImageElement | null, progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const vw = canvas.clientWidth || window.innerWidth;
      const vh = canvas.clientHeight || window.innerHeight;
      // Cap mobile Canvas DPR to 1.5 for 60 FPS GPU fill-rate on mid-range Android devices
      const maxDpr = vw < 768 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      const targetW = Math.round(vw * dpr);
      const targetH = Math.round(vh * dpr);
      const widthChanged = Math.abs(vw - lastViewportWRef.current) >= 2;
      if (canvas.width === 0 || widthChanged || Math.abs(canvas.height - targetH) > 140 * dpr) {
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
          lastViewportWRef.current = vw;
        }
      }

      const scaleX = canvas.width / Math.max(1, vw);
      const scaleY = canvas.height / Math.max(1, vh);
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      const focalX = getSceneFocalX(progress, vw / Math.max(1, vh));
      const { dx, dy, dw, dh } = computeCoverDrawRect(vw, vh, focalX);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    useImperativeHandle(ref, () => ({
      drawImage: (img, progress) => {
        if (img) lastImgRef.current = img;
        lastProgressRef.current = progress;
        paint(img ?? lastImgRef.current, progress);
      },
      resize: () => {
        paint(lastImgRef.current, lastProgressRef.current);
      },
    }));

    useEffect(() => {
      const onResize = () => {
        paint(lastImgRef.current, lastProgressRef.current);
      };
      window.addEventListener("resize", onResize, { passive: true });
      return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
      <div className="absolute inset-0 overflow-hidden bg-midnight-burgundy">
        {/* Immediate SSR/LCP frame-0001 layer before canvas hydrates */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/frames/glora/frame-0001.webp"
          alt="Glora Lichi White Hand Wash burgundy silk introduction"
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            initialFrameReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full block"
        />
      </div>
    );
  }
);
