"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

interface RectBox {
  label: string;
  rect: DOMRect;
  kind: "product" | "content" | "header" | "anchor";
}

function rectsOverlap(a: DOMRect, b: DOMRect, pad = 0): boolean {
  return !(
    a.right + pad <= b.left ||
    a.left - pad >= b.right ||
    a.bottom + pad <= b.top ||
    a.top - pad >= b.bottom
  );
}

function subscribeNoop() {
  return () => {};
}

function getDebugEnabled(): boolean {
  if (process.env.NODE_ENV === "production") return false;
  return new URLSearchParams(window.location.search).get("debugLayout") === "1";
}

/**
 * Development-only layout & collision debugger enabled via ?debugLayout=1.
 * Measures [data-product-bbox], [data-protected-content], [data-protected-header], and [data-product-anchor].
 */
export function CollisionDebugger() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    getDebugEnabled,
    () => false
  );
  const [boxes, setBoxes] = useState<RectBox[]>([]);
  const [collisions, setCollisions] = useState<string[]>([]);
  const [scrollInfo, setScrollInfo] = useState({ pct: 0, section: "experience" });

  useEffect(() => {
    if (!enabled) return;

    const inspect = () => {
      const nextBoxes: RectBox[] = [];
      const foundCollisions: string[] = [];

      const header = document.querySelector<HTMLElement>("[data-protected-header]");
      const headerRect = header?.getBoundingClientRect();
      if (headerRect) {
        nextBoxes.push({ label: "HEADER", rect: headerRect, kind: "header" });
      }

      const visibleProducts: Array<{ label: string; rect: DOMRect }> = [];
      document.querySelectorAll<HTMLElement>("[data-product-bbox]").forEach((el) => {
        const style = window.getComputedStyle(el);
        const parentStyle = el.parentElement
          ? window.getComputedStyle(el.parentElement)
          : null;
        if (style.opacity === "0" || parentStyle?.opacity === "0") return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const lbl = `PRODUCT:${el.dataset.productBbox}`;
        visibleProducts.push({ label: lbl, rect: r });
        nextBoxes.push({ label: lbl, rect: r, kind: "product" });
      });

      document
        .querySelectorAll<HTMLElement>("[data-protected-content]")
        .forEach((el) => {
          const parentChapter = el.closest<HTMLElement>("[data-story-chapter]");
          if (
            parentChapter &&
            Number(window.getComputedStyle(parentChapter).opacity) < 0.25
          ) {
            return;
          }
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const lbl = `CONTENT:${el.dataset.protectedContent}`;
          nextBoxes.push({ label: lbl, rect: r, kind: "content" });

          if (headerRect && rectsOverlap(r, headerRect, -2)) {
            foundCollisions.push(`${lbl} overlaps HEADER`);
          }
          for (const p of visibleProducts) {
            if (rectsOverlap(p.rect, r, 0)) {
              foundCollisions.push(`${p.label} overlaps ${lbl}`);
            }
          }
        });

      document.querySelectorAll<HTMLElement>("[data-product-anchor]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        nextBoxes.push({
          label: `ANCHOR:${el.dataset.productAnchor}`,
          rect: r,
          kind: "anchor",
        });
      });

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.round((window.scrollY / maxScroll) * 100);
      let activeSection = "experience";
      document
        .querySelectorAll<HTMLElement>("section[id], [data-story-chapter]")
        .forEach((s) => {
          const r = s.getBoundingClientRect();
          if (
            r.top <= window.innerHeight * 0.5 &&
            r.bottom >= window.innerHeight * 0.5
          ) {
            const op = Number(window.getComputedStyle(s).opacity);
            if (op > 0.4) {
              activeSection = s.id || s.dataset.storyChapter || activeSection;
            }
          }
        });

      setBoxes(nextBoxes);
      setCollisions(foundCollisions);
      setScrollInfo({ pct, section: activeSection });
    };

    inspect();
    window.addEventListener("scroll", inspect, { passive: true });
    window.addEventListener("resize", inspect, { passive: true });
    return () => {
      window.removeEventListener("scroll", inspect);
      window.removeEventListener("resize", inspect);
    };
  }, [enabled]);

  if (!enabled || process.env.NODE_ENV === "production") return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {boxes.map((b, idx) => {
        const color =
          b.kind === "product"
            ? "#00ff88"
            : b.kind === "content"
              ? "#ff3b6b"
              : b.kind === "header"
                ? "#38bdf8"
                : "#facc15";
        return (
          <div
            key={`${b.label}-${idx}`}
            style={{
              left: b.rect.left,
              top: b.rect.top,
              width: b.rect.width,
              height: b.rect.height,
              border: `1.5px dashed ${color}`,
            }}
            className="fixed"
          >
            <span
              style={{ backgroundColor: color }}
              className="px-1 py-0.5 text-[10px] font-mono text-black"
            >
              {b.label}
            </span>
          </div>
        );
      })}

      <div className="fixed bottom-3 left-3 bg-black/85 text-white px-3 py-2 font-mono text-xs rounded border border-white/20 max-w-sm">
        <div>
          Section: {scrollInfo.section} | Scroll: {scrollInfo.pct}%
        </div>
        <div className={collisions.length ? "text-red-400" : "text-emerald-400"}>
          {collisions.length
            ? `COLLISIONS (${collisions.length}): ${collisions.join("; ")}`
            : "COLLISIONS: 0 (PASS)"}
        </div>
      </div>
    </div>
  );
}
