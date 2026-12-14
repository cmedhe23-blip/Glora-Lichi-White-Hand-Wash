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

## 3. Production Build & Verification
```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## 4. Hosting & Asset Delivery Recommendations
- **Target Platform**: Vercel (or any Node.js / static-capable Next.js host).
- **Caching Headers**: Configure immutable long-lived `Cache-Control: public, max-age=31536000, immutable` for `/frames/glora/*.webp` and `/images/*` so repeat and reverse scrubs serve straight from browser cache.
- **Asset Size Note**: `/public/frames/glora/` contains 720 WebP files (`~24 MB` total), well within standard Vercel deployment asset limits, with progressive client-side hydration.

## 5. Rollback Procedure
- Revert to previous verified deployment via `vercel rollback` or redeploy the last tagged release commit (`git revert` + `npm run build`).
