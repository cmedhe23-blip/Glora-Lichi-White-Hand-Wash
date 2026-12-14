# 10 — Asset Inventory & Optimization Status

## 1. Centralized Product Asset Registry (`src/data/productAssets.ts`)
All product images are managed from one centralized configuration (`productAssets`) and stored in `/public/images/products/`.

### Primary Normalized Product Assets (`620 × 1524` RGBA WebP)
| Key | Output Path | Original Backup Source | Purpose |
|---|---|---|---|
| `main` | `/public/images/products/glora-product-main.webp` | `public/images/products/originals/Glora Lichi White Hand Wash Bottle-3.png` | Primary travelling product (`PersistentProduct`), hero-to-web handoff, mobile stacked showcase |
| `front` | `/public/images/products/glora-product-front.webp` | `public/images/products/originals/Glora Lichi white hand wash bottle-1.png` | Product Studio front view, high-res zoom inspection, Signature Ending showcase, 3D front label texture |
| `back` | `/public/images/products/glora-product-back.webp` | `public/images/products/originals/Glora Lichi White Hand Wash Bottle-2.png` | Product Studio back view (commercial block cleanly concealed), 3D back label texture |

### Alpha Cleanup & Dimensional Normalization
- Connected-component silhouette filtering removed isolated detached specks (`7–9` stray pixels outside the bottle) while keeping the entire white pump head, stem, collar, transparent glass edges, lotus logo, and fruit artwork 100% opaque/intact.
- All three assets were normalized onto identical `620×1524` canvases (aligned bottle torso center `x = 310` and bottle base `y = 1512`) and visually verified over Black (`#000000`), Burgundy (`#19090D`), Pearl White (`#FFF9F3`), Pink (`#F4C9D8`), and Checkerboard backgrounds.

## 2. Video & Supporting Studio Assets
| Asset | Source | Dimensions & Format | Status |
|---|---|---|---|
| Master Commercial Film | `gemini_generated_video_e65856d2-clean.mp4` | MP4 (`1280×720`, `24 FPS`, `720` frames, `30.00s`, `27.88 MB`) | Stored at `/public/videos/glora-hero.mp4` |
| Hero Canvas Frames | Extracted via FFmpeg from `glora-hero.mp4` | `720` WebP files (`1280×720`, `~24 MB` total) | Stored at `/public/frames/glora/frame-0001..0720.webp` |
| Scrubbing Benchmark MP4 | Keyframed GOP-6 H.264 encode | MP4 (`9.08 MB`, no audio) | Stored at `/public/videos/glora-hero-scrub.mp4` |
| Lotus Crest Logo | Cropped from original front label | `284×204` RGBA WebP | Stored at `/public/images/glora-lotus-logo.webp` |
| Clean Frame-720 Backdrop | Inpainted `frame-0720.webp` plate | `1280×720` WebP | Stored at `/public/images/glora-final-backdrop.webp` |
| Lifestyle Studio Photo | `WhatsApp Image 2026-12-14 at 8.37.33 PM.jpeg` | `1024×1536` WebP | Stored at `/public/images/glora-lifestyle-studio.webp` |
| Pump & Lychee Stills | Extracted from `frame-0432` & `frame-0240` | `1280×720` WebP | Stored at `/public/images/pump-closeup.webp` & `lychee-scene.webp` |
