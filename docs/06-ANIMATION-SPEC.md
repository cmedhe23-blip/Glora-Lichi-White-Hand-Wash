# 06 — Animation & Scroll Specification

## 1. Synchronized Animation Architecture
All motion across the site runs on a single unified clock:
- **Lenis** handles natural smooth vertical scrolling (`lerp: 0.055`, `wheelMultiplier: 0.88`, `touchMultiplier: 1.05`), exposing unquantized `animatedScroll` and feeding `ScrollTrigger.update` via `gsap.ticker`.
- **GSAP + ScrollTrigger** orchestrate:
  1. The pinned 30-second (`720`-frame) cinematic hero scrub (`#experience`).
  2. Chapter 01 fade-out by `13%` (before bottle emergence at `15%`) & Signature Reveal at `85%–100%`.
  3. Non-dip video-to-website bottle handoff at `94%–100%` using `glora-product-main.webp` over `glora-final-backdrop.webp`.
  4. Natural vertical scroll storytelling flow (`#story-stage`) over a sticky `ContinuousBackground` (`sticky top-0 h-[100dvh] -mb-[100dvh]`), driving layout-measured `PersistentProduct` landmarks via frame-rate-independent exponential damping (`1 - Math.exp(-k * dt)`), zero per-frame layout reflows/React re-renders, GPU-only transforms (`translate3d`, `scale`, `rotate`, `rotateY`), and velocity lean.

## 2. Natural Vertical Scroll Storytelling (`#story-stage`)
Across Desktop (`>= 1024px`), Tablet (`768px–1023px`), and Mobile / Android (`360px–767px`, whenever `!reducedMotion`), sections (`BrandStory`, `LichiExperience`, `Benefits`, `Ingredients`, `DailyRitual`) scroll naturally as full vertical bands (`min-h-[92svh..96svh]` mobile, `min-h-[108vh..115vh]` desktop) without pinning sections like a slide deck:
- **Quintic Hold-Arc-Hold Rhythm (`evaluateContinuousJourney`)** between consecutive measured `sectionCenterScrollY` landmarks:
  - Uses C2-continuous quintic `smootherstep` (`[0.18..0.82]` transition window) with subtle scroll-linked buoyant float drift (`±0.8vh`), `-1.6vh` (mobile) / `-3.2vh` (desktop) arc elevation, and `0.95`–`0.96` scale dip across open vertical seams.
- **Mobile & Android Address-Bar Immunity**:
  - `ScrollTrigger.config({ ignoreMobileResize: true })` and `useResponsiveAnimation` guard against minor `< 130px` height fluctuations when Android Chrome or iOS Safari collapses the URL bar during touch scrolling, paired with native scroll listeners waking the GPU interpolator immediately on touch flings.
  - On viewports `< 768px`, each side-lane section allocates a protected `35vw` lateral corridor (`minGap = 14px` verified by `useProductPosition`) beside readable mobile copy (`clamp(1.65rem, 5vw, 4.25rem)` display headings) so the bottle travels boldly between left, center (`Benefits`), and right lanes without crossing words, matching the desktop travel look.
- **2.5D Photorealistic Motion Upgrades** (applied on `PersistentProduct` without distorting label artwork):
  - **Inward Perspective Yaw (`rotateY`)**: Turns `-6.5deg` to `+6.5deg` (`perspective(1400px)`) so the bottle subtly angles inward toward the active writing column.
  - **Scroll Velocity Lean (`±2.2deg`)**: Smooth damped Z-rotation proportional to scroll velocity via `gsap.ticker`.
  - **Masked Champagne Glass Sheen (`sheenShift`)**: Diagonal specular highlight (`mix-blend-soft-light`) masked to the exact `glora-product-main.webp` alpha silhouette, gliding across the transparent bottle surface during scroll travel.
- **Protected Zones & Clean Dock**: Every section maintains protected 12-column grids (`>= 64px` desktop gap) with `[data-protected-content]`, and `PersistentProduct` docks cleanly at the bottom of `#how-to-use` (`scrollY > anchors.ritual.sectionCenterScrollY`) before `#studio`, `#ending`, and `Footer`.

## 3. Layout-Aware Anchor References (`STORY_ANCHORS` + `ENDING_REFERENCE`)
Actual pixel destinations are calculated from `[data-product-anchor]` `getBoundingClientRect()` via `useProductPosition` (recalculated on resize, orientation change, fonts ready, image load, `ResizeObserver`, and `ScrollTrigger.refresh`):
| Section | Fallback X | Fallback Y | Target Height | Rotation | Text Zone |
|---|---|---|---|---|---|
| Brand Story | `74%` | `54%` | `65vh` | `+3deg` | Left (`cols 1–5`) |
| Lichi Fragrance | `26%` | `54%` | `63vh` | `-3deg` | Right (`cols 8–12`) |
| Benefits | `50%` | `59%` | `55vh` | `0deg` | Above + leader-line pins |
| Ingredients | `74%` | `54%` | `65vh` | `+2deg` | Left (`cols 1–6`) |
| How to Use | `26%` | `54%` | `62vh` | `-2deg` | Right (`cols 8–12`) |
| Signature Ending (in-flow) | `72%` | `54%` | `68vh` | `0deg` | Left (`cols 1–5`) |

## 4. Release Before Studio & Footer
- `PersistentProduct` is scoped strictly inside `#story-stage` and docks at the bottom of `#story-stage` when `#studio` enters—never remaining globally fixed over `#studio`, `#ending`, or `Footer`.
- `#ending` owns its own in-flow right-column bottle and scrolls naturally above `Footer`.

## 5. Fallback States (`prefers-reduced-motion: reduce`)
- Only under `prefers-reduced-motion: reduce`, `#story-stage` disables motion and renders the accessible static editorial stacked layout (`min-h-screen` sections with centered static product visuals and zero animations).
