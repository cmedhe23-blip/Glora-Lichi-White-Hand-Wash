# 16 — Implementation Plan & Checklist

## 1. Execution Phases
1. **Phase 1 — Discovery & Asset Pipeline**: Inspect supplied MP4 (`720` frames, `30s`) & studio photographs; extract 720 WebP frames; generate transparent front/back cutouts (concealing commercial block on back), clean backdrop plate, and lotus logo. ✅
2. **Phase 2 — Project Documentation**: Author `docs/01-PRD.md` through `docs/16-IMPLEMENTATION-PLAN.md` and `README.md`. ✅
3. **Phase 3 — Design System & Shell**: Configure Tailwind v4 tokens, `Cormorant Garamond` + `Manrope` typography, metadata, sitemap/robots, `SmoothScroll`, `Navbar`, and `Footer`.
4. **Phase 4 — Cinematic Hero**: Implement `useFrameSequence`, `FrameCanvas`, `HeroTypography`, `ScrollIndicator`, `LoadingScreen`, and `CinematicHero` (`900vh`/`600vh`) with Skip Intro & Chapter 07 Reveal.
5. **Phase 5 — Seamless Handoff & Travelling Product**: Implement `ProductHandoff` alignment bridge and `TravellingProduct` GSAP MotionPath timeline (`START → RIGHT → LEFT → CENTRE → RIGHT → LEFT → CENTRE → RIGHT`).
6. **Phase 6 — Story Sections & Hotspots**: Implement `BrandStory`, `LichiExperience`, `Benefits` + `ProductHotspots`, `Ingredients`, `DailyRitual`, and `SignatureEnding`.
7. **Phase 7 — Interactive Product Studio**: Implement dynamic Three.js / React Three Fiber `ProductStudio` (front/back/exploded/reset + PBR glass & studio lighting) and verified `ProductViewer` fallback.
8. **Phase 8 — QA, Performance & Production Build**: Verify lint, TypeScript, production build, and live browser testing across desktop & mobile viewports; update `docs/14-TESTING-QA.md`.

## 2. Known Limitations / Remaining Optional Assets
- No CAD `.glb`/`.gltf` model was supplied, so the 3D Studio uses a faithful procedural PBR bottle mesh textured with the verified front/back label artwork alongside an honest high-resolution photo viewer (`glora-bottle-front` / `glora-bottle-back`).
