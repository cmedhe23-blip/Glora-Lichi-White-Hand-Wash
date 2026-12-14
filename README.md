# GLORA — The Essence of Elegance

Ultra-premium cinematic 3D & scroll-driven product launch website for **Glora® Lichi White Hand Wash** (`250 ml` · *Soft Hands. Healthy Skin.*).

## Tech Stack
- **Framework**: Next.js `16.5.1` (App Router, TypeScript)
- **Styling**: Tailwind CSS `v4` with custom luxury design tokens & fluid `clamp()` typography (`Cormorant Garamond` + `Manrope`)
- **Motion & Smooth Scroll**: GSAP (`ScrollTrigger`, `MotionPathPlugin`) + Lenis
- **3D Product Studio**: Three.js + `@react-three/fiber` + `@react-three/drei` (dynamically imported) + verified high-res Front/Back Photo Viewer
- **Video & Frame Pipeline**: FFmpeg (`720` WebP frames at `24 FPS` from the `30s` `1280×720` master commercial)

## Project Documentation
Full specifications reside in `/docs`:
- [01-PRD.md](docs/01-PRD.md) — Product vision, objectives, scope, acceptance criteria
- [02-BRD.md](docs/02-BRD.md) — Business objectives & brand positioning
- [03-SRS.md](docs/03-SRS.md) — Functional & non-functional system requirements
- [04-UI-UX.md](docs/04-UI-UX.md) — User journey, layouts, interaction states
- [05-DESIGN-SYSTEM.md](docs/05-DESIGN-SYSTEM.md) — Colors, typography, spacing, lighting, motion
- [06-ANIMATION-SPEC.md](docs/06-ANIMATION-SPEC.md) — 720-frame storyboard, handoff geometry, MotionPath coordinates
- [07-TECH-ARCHITECTURE.md](docs/07-TECH-ARCHITECTURE.md) — Application modules & dependency architecture
- [08-SITEMAP.md](docs/08-SITEMAP.md) — Route hierarchy & section anchors
- [09-CONTENT.md](docs/09-CONTENT.md) — Approved product copy & strict restrictions
- [10-ASSETS.md](docs/10-ASSETS.md) — Asset inventory & optimization status
- [11-PERFORMANCE.md](docs/11-PERFORMANCE.md) — WebP vs MP4 benchmark, bounded LRU cache, CWV targets
- [12-SEO.md](docs/12-SEO.md) — Metadata, Open Graph, JSON-LD, sitemap & robots
- [13-RESPONSIVE.md](docs/13-RESPONSIVE.md) — Responsive viewports & scene-aware video framing
- [14-TESTING-QA.md](docs/14-TESTING-QA.md) — QA test suite & measured results
- [15-DEPLOYMENT.md](docs/15-DEPLOYMENT.md) — Build, hosting, caching & rollback instructions
- [16-IMPLEMENTATION-PLAN.md](docs/16-IMPLEMENTATION-PLAN.md) — Execution checklist & remaining asset notes

## Local Development
```bash
npm install
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000).

## Asset Preparation (FFmpeg)
The `720` hero frames are already extracted into `public/frames/glora/frame-0001.webp` through `frame-0720.webp`. To regenerate from `public/videos/glora-hero.mp4`:
```bash
ffmpeg -y -i public/videos/glora-hero.mp4 -vf "fps=24" -c:v libwebp -quality 84 -compression_level 4 public/frames/glora/frame-%04d.webp
```

## Verification & Production Build
```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
npm run start
```
