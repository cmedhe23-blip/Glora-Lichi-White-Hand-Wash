# 15 — Build & Deployment Guide

## 1. Environment & Prerequisites
- Node.js `20+` (tested on `v24.18.0`)
- npm `10+` (tested on `11.16.0`)
- FFmpeg `7+` / `8+` (only needed if regenerating `/public/frames/glora/*.webp` from source MP4)

## 2. Local Development Commands
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## 3. Production Static Export & Verification
```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```
`next build` outputs a pure static export (`output: "export"`, `images: { unoptimized: true }`) into `./out/`.

## 4. Cloudflare Workers Deployment (`wrangler.jsonc`)
- **Project / Worker Name**: `glora-lichi-white-hand-wash` ([wrangler.jsonc](../wrangler.jsonc), `"workers_dev": true`)
- **Root Directory**: `/`
- **Build Command**: `npm run build` (generates `./out/`)
- **Deploy Command**: `npx wrangler deploy` (or `npx wrangler deploy --dry-run` to validate locally)
- **Assets Directory**: `./out` (`not_found_handling: "404-page"`)
- **Cache Headers**: Configured via [public/_headers](../public/_headers) (copied automatically to `out/_headers`): immutable 1-year caching for `/frames/*`, 24-hour + SWR for `/images/*`, and 7-day + SWR for `/videos/*`.
- **File Size Budget (`<= 25 MiB` per asset)**: `public/videos/glora-hero.mp4` is optimized to `7,788,996` bytes (`~7.43 MiB`, preserving `1280×720` @ `24 FPS`, `30s`) while the original `27,878,505`-byte master video (`assets/originals/glora-hero-master.mp4`) and unused source files reside outside `public/` / `out/`.

## 5. Rollback Procedure
- Revert via `npx wrangler rollback` or redeploy a previous tagged commit from GitHub.
