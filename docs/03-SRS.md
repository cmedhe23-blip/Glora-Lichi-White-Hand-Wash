# 03 — Software Requirements Specification (SRS)

## 1. System Overview
A client-enhanced Next.js 16 (App Router) TypeScript web application powered by a synchronized GSAP + Lenis scroll architecture, an HTML5 Canvas 720-frame progressive decoder, and a dynamically loaded React Three Fiber / Three.js Product Studio.

## 2. Functional Requirements
| Req ID | Description |
|---|---|
| FR-01 | The initial viewport must display frame `0001` of the 720-frame hero sequence immediately without video autoplay or audio playback. |
| FR-02 | Scrolling down advances the frame index monotonically (`1 → 720`); scrolling up reverses (`720 → 1`); halting scroll freezes the exact frame on canvas. |
| FR-03 | A visible, keyboard-focusable **Skip Intro** control must smoothly scroll past the pinned hero stage to `#brand-story`. |
| FR-04 | At `progress >= 0.96` of the hero stage, the seamless handoff overlays the isolated transparent front bottle onto the exact spatial footprint of the video bottle (`x ≈ 70%`, `y ≈ 50%`), crossfades to a clean background plate, and hands control to the persistent `TravellingProduct` layer. |
| FR-05 | Reversing scroll back into the hero stage must reverse the handoff cleanly with zero duplicate bottle frames. |
| FR-06 | `TravellingProduct` must interpolate along smooth GSAP MotionPath curves across Brand Story, Lichi Experience, Benefits, Ingredients, Daily Ritual, and Signature Ending. |
| FR-07 | Interactive hotspots around the bottle in `#benefits` must toggle active benefit details on click/tap/Enter/Space, dim inactive annotations, and allow Escape/close dismissal. |
| FR-08 | `ProductStudio` must offer an interactive WebGL 3D Studio mode (using a faithful transparent bottle assembly with studio lighting and contact shadows, drag rotation, controlled zoom, front/back presets, exploded view toggle, and reset view) AND an honest High-Res Photo Viewer mode (Front view, Back view with commercial block concealed, interactive zoom/pan) with WebGL fallback. |
| FR-09 | Navigation links (`Experience`, `Benefits`, `Ingredients`, `How to Use`, `Explore Product`) and ending CTAs (`Explore Ingredients`, `Explore Again`) must scroll accurately to their timeline targets via Lenis. |
| FR-10 | When `prefers-reduced-motion: reduce` is active, scroll-pinning and continuous scrubbed animations must yield to an accessible, static/crossfade editorial presentation with full content readability. |

## 3. Non-Functional Requirements
- **Performance**: Target LCP ≤ 2.5s (frame `0001` priority preload + inline poster/initial frame), CLS ≤ 0.1, INP ≤ 200ms, bounded canvas image cache (≤ 110 decoded `ImageBitmap`/Image objects in memory at once), zero React state updates per scroll tick inside hot animation loops.
- **Accessibility**: WCAG 2.1 AA contrast on all text overlays, semantic landmarks (`header`, `main`, `section`, `footer`), full keyboard tab order, visible `:focus-visible` rings in champagne/magenta, `aria-expanded` / `aria-controls` on interactive hotspots and mobile drawer.
- **Browser Compatibility**: Chrome/Edge 115+, Firefox 115+, Safari 16.4+ (desktop & iOS), Android Chrome 115+.
- **Security & Privacy**: Zero third-party tracking scripts; no external runtime dependencies for core video/frames; clean `robots.txt` and `sitemap.xml`.

## 4. System Failure & Fallback Behaviour
- **Slow Network**: Display nearest decoded frame (no blank canvas flashes) while progressively hydrating adjacent frames in scroll direction; subtle progress indicator during initial keyframe buffer.
- **WebGL Unavailable / Disabled**: `ProductStudio` detects WebGL capability and gracefully defaults to the Verified Front/Back High-Resolution Photo Viewer without throwing uncaught exceptions.
