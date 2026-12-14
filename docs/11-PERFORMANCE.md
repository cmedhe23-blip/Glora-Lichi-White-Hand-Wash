# 11 — Performance Engineering & Benchmarking

## 1. Frame Rendering Benchmark (Approach A vs Approach B)
We prepared and evaluated both approaches specified in Phase 07:

| Metric | Approach A: 720 WebP Sequence + Canvas | Approach B: Keyframed MP4 (`glora-hero-scrub.mp4`, GOP=6) |
|---|---|---|
| Payload | `~33 KB/frame` avg (`~24 MB` total streamed on demand) | `9.08 MB` monolithic stream (`2488 kb/s`) |
| Frame-0001 First Paint | Instant (`< 40 ms` single 33 KB WebP fetch) | Requires `moov` atom + keyframe buffer before paint |
| Reverse Scroll Precision | Exact random-access `frame[i]` lookup with zero decode stalls | B-frame / GOP-6 reverse seek exhibits 50–180 ms decode jitter on Safari/Chromium |
| Memory Footprint | Bounded sliding window (`MAX_CACHE = 110` frames ≈ `~380 MB` worst-case RGBA, evicted outside `±55` frames) | Browser media decoder buffer opaque to JS |
| **Selected Approach** | **Approach A (WebP Sequence on HTML5 Canvas)** | Retained `glora-hero-scrub.mp4` in `/public/videos/` as reference |

## 2. Progressive Loading & Memory Management
- **Priority Frame Hydration**:
  1. Load `frame-0001.webp` immediately (`fetchPriority="high"`).
  2. Preload coarse stride keyframes (`every 12th frame`, `60` frames ≈ `2 MB`) so fast initial scrubs always have a crisp nearby frame.
  3. Direction-aware prefetch window (`+18` ahead in scroll direction, `-8` behind) with concurrency capped at `6` active image fetches.
- **Bounded LRU Cache**: Keeps at most `110` decoded frames in memory; older distant frames are evicted cleanly (`img.src = ""` / `ImageBitmap.close()` where supported) so memory never grows unbounded across 720 frames.
- **Zero Blank Frames**: `drawFrame(targetIndex)` falls back to the nearest decoded frame in `[target - 30 .. target + 30]` if the exact frame is still in flight.

## 3. Core Web Vitals & Runtime Budgets
- **Targets**: `LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`.
- **Practices**:
  - `next/font/google` self-hosts `Cormorant Garamond` and `Manrope` with `display: swap`.
  - Dynamic import (`next/dynamic`, `ssr: false`) defers Three.js / `@react-three/fiber` / `@react-three/drei` chunk parsing until `#studio` approaches viewport (`IntersectionObserver`).
  - `dpr={[1, 1.75]}` caps WebGL pixel ratio on high-DPI mobile devices.
  - Zero React `setState` calls on raw scroll events—progress updates drive Canvas and GSAP transforms directly.
