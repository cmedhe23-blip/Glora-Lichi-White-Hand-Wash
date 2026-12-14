# 19 — Performance Engineering Report

## 1. Observed Build & Execution Measurements
| Check / Resource | Observed Measurement | Notes |
|---|---|---|
| Turbopack Compile (`npm run build`) | `857ms` | Next.js `16.5.1` (`Cache Components` + `Partial Prefetching` enabled) |
| TypeScript Verification | `2.5s` (build phase), `0` errors | `npx tsc --noEmit` also `0` errors |
| Static Prerendering | `260ms` (`6` workers) | Routes `/`, `/_not-found`, `/robots.txt`, `/sitemap.xml` |
| Initial SSR Document Payload (`GET /`) | `67,478` characters | Semantic HTML + JSON-LD + `glora-lotus-logo` + `frame-0001` preload |
| Automated Test Suite (`npm test`) | `281.19ms` (`9/9` passed) | Pure Node built-in test runner |
| `glora-product-main.webp` (`620×1524`) | `211,476` bytes (~`206.5 KiB`) | Normalized RGBA WebP |
| `glora-product-front.webp` (`620×1524`) | `220,634` bytes (~`215.5 KiB`) | Normalized RGBA WebP |
| `glora-product-back.webp` (`620×1524`) | `159,850` bytes (~`156.1 KiB`) | Normalized RGBA WebP |
| Hero Sample WebP Frames (`1280×720`) | `15.9 KB` (`0001`), `44.7 KB` (`0360`), `31.5 KB` (`0720`) | Progressive LRU cache bounded to `<= 110` decoded frames |
| Master Hero MP4 (`public/videos/glora-hero.mp4`) | `27,878,505` bytes (~`26.6 MiB`) | Stored source reference (`30s`, `24 FPS`) |

## 2. Implemented Runtime & GPU Optimizations
- **Zero Per-Frame React Re-renders**: `#story-stage` and `#experience` drive DOM `transform` and `opacity` imperatively via refs; React state changes strictly on coarse threshold crossings (navbar surface polarity, hotspot interactivity).
- **Zero Per-Frame Layout Reflow / Paint**: `PersistentProduct` fixes `width` and `height` once on breakpoint initialization and animates exclusively via `translate3d`, `scale`, `rotate`, `perspective(1400px) rotateY`, and masked `translate3d` sheen.
- **Mobile Canvas & Scroll Optimization**: `FrameCanvas` caps mobile DPR (`vw < 768`) to `1.5` and skips redundant backing buffer reallocation on minor (`<= 140px * dpr`) browser toolbar height shifts; `ScrollTrigger.config({ ignoreMobileResize: true })` prevents mid-swipe timeline resets on Android/iOS.
- **3D WebGL Budget**: `ProductStudio` is dynamically loaded (`ssr: false`) via `IntersectionObserver` (`rootMargin: "450px"`), defaults `#studio` to verified studio photography (`ProductViewer`), caps canvas DPR to `[1, 1.75]`, and explicitly disposes `THREE.Texture` + `THREE.LatheGeometry` on unmount.

## 3. Unmeasured Runtime Metrics (Requires Real HTTPS Browser Profiling)
- **Lighthouse Scores (Performance / Accessibility / Best Practices / SEO)** and **Field/Lab CWV (`LCP`, `CLS`, `INP`, live FPS)** were **NOT measured** in headless Chromium during this session due to local Chrome remote-debugging / sandbox permissions. Run Chrome Lighthouse against your live production deployment URL once published to record lab & field metrics.
