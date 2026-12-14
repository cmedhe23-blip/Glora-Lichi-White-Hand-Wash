# 13 — Responsive Design Specification

## 1. Target Breakpoints
- `1920 × 1080`
- `1536 × 864`
- `1440 × 900`
- `1366 × 768`
- `1280 × 720`
- `1024 × 768`
- `768 × 1024`
- `430 × 932`
- `390 × 844`
- `360 × 800`

## 2. Scene-Aware Hero Video & Canvas Positioning
- On viewports narrower than `16:9`, `FrameCanvas` pans horizontal cover focus smoothly from `0.50` (Chapters 01–06) toward `0.69` (Chapter 07) so the right-side bottle stays uncropped while the left-side typography sits cleanly below `--header-height`.

## 3. Protected 12-Column Grid & Dynamic Anchor System
- **Desktop & Tablet (`>= 768px`, height `>= 620px`)**:
  - Coordinated pinned `#story-stage` with `--header-height` (`80px` desktop / `64px` tablet) protected top offset.
  - Left-info chapters (`Brand Story`, `Ingredients`, `Signature Ending`): `cols 1–5` (or `1–6`) copy, `cols 6–7` protected spacer (`>= 64px` desktop / `>= 32px` tablet), `cols 8–12` `<ProductAnchor />`.
  - Right-info chapters (`Lichi Fragrance`, `How to Use`): `cols 1–5` `<ProductAnchor />`, `cols 6–7` protected spacer, `cols 8–12` copy.
  - `Benefits`: Heading cleanly above `<ProductAnchor name="benefits" />` (`55vh` target bottle) with champagne leader-line annotations positioned beside the bottle.
  - `useProductPosition` measures actual rendered `getBoundingClientRect()` bounds and dynamically constrains bottle height/width so rotated silhouettes never intersect `[data-protected-content]` or `--header-height`.

## 4. Mobile & Android Natural Travelling Flow (`< 768px`)
- Active across `360×800`, `390×844`, `412×915`, `430×932`, and Android touch viewports whenever `prefers-reduced-motion` is off.
- **Top**: Protected mobile header (`64px`), `ScrollTrigger.config({ ignoreMobileResize: true })`, and `useResponsiveAnimation` height-jitter protection against URL bar auto-hiding.
- **Protected Lateral Travel**: `BrandStory` (`left copy` + `35vw right lane`), `LichiExperience` (`35vw left lane` + `right copy`), `Benefits` (`heading top` + `38svh centered showcase`), `Ingredients` (`left copy` + `35vw right lane`), and `DailyRitual` (`35vw left lane` + `right steps`). `useProductPosition` enforces a minimum `14px` gap on `< 768px` and strictly constrains `Benefits` bottle height below the subtitle on all screens.
- Only `prefers-reduced-motion: reduce` switches `#story-stage` into the static `stacked` layout.
- `overflow-x: clip` and safe-area padding prevent horizontal overflow on all portrait and landscape viewports.
