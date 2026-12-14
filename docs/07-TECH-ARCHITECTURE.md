# 07 — Technical Architecture

## 1. Framework & Rendering Model
- **Framework**: Next.js `16.5.1` (App Router, `src/` directory, TypeScript strict mode, Tailwind CSS `v4`).
- **Rendering Strategy**:
  - Server-rendered shell (`page.tsx`, `layout.tsx`) outputs semantic HTML, SEO metadata, JSON-LD structured data, and critical typography/color tokens (`--header-height: 64px / 80px`).
  - Client islands handle Lenis smooth scroll, GSAP ScrollTrigger orchestration, Canvas 720-frame rendering, dynamic layout measurement (`useProductPosition`), and lazy-loaded Three.js studio inspection.

## 2. Directory & Module Responsibilities
- `src/data/`
  - `product.ts` — Approved copy, ingredients, benefits, ritual steps, storyboard chapters, and anchor reference coordinates.
  - `productAssets.ts` — Centralized product asset paths (`main`, `front`, `back`, `lifestyle`, `logo`, `finalBackdrop`, `pumpCloseup`, `lycheeScene`) and normalized dimensions (`620×1524`).
- `src/hooks/`
  - `useFrameSequence.ts` — Progressive, direction-aware frame loader with bounded decoded-frame cache (`MAX_DECODED_CACHE = 110`).
  - `useProductPosition.ts` — Measures `[data-product-anchor]` and `[data-protected-content]` via `getBoundingClientRect()` and enforces `>= 64px` desktop / `>= 32px` tablet gaps and header clearance; updates on resize, orientation, fonts, images, `ResizeObserver`, and `ScrollTrigger.refresh`.
  - `useReducedMotion.ts`, `useResponsiveAnimation.ts`, `useScrollProgress.ts`.
- `src/animations/`
  - `heroTimeline.ts` — Pinned hero frame mapping, portrait focal panning, and `frame-0720` projection geometry.
  - `productTimeline.ts` — Coordinated Two-Phase Master Timeline evaluator (`evaluateMasterStoryTimeline`).
- `src/components/`
  - `StoryStage.tsx`, `ContinuousBackground.tsx`, `PersistentProduct.tsx`, `ProductAnchor.tsx` — Unified sticky storytelling stage and continuous scroll-driven environment.
  - `product/ProductViewer.tsx` (default high-res Studio Photography crossfade & zoom viewer), `product/ProductStudio.tsx` (`Box3` auto-fit 3D studio with deliberate zoom activation and external leader-line pins), `product/ProductHotspots.tsx`.
  - `debug/CollisionDebugger.tsx` — Dev-only (`?debugLayout=1`) bounding-box and intersection inspector.
