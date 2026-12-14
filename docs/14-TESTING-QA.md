# 14 — Testing & Quality Assurance Log

## 1. Screen Recording & Code Audit Findings
Reviewed `Recording 2026-12-15 000323.mp4` (`1914×952`, `48.17s`) and identified 6 root causes that were repaired:
1. **Damaged Pump Cutout (`rec-011`)**: Replaced with cleaned, silhouette-normalized `620×1524` WebPs (`glora-product-main.webp`, `glora-product-front.webp`, `glora-product-back.webp`).
2. **Benefits Card Overlap & Section Seam (`rec-015`, `rec-017`)**: Replaced floating rectangular cards with anchored champagne leader-line annotations enabled only after the bottle reaches the `Benefits` anchor, and replaced abrupt section backgrounds with `ContinuousBackground`.
3. **Navbar & Header Collisions (`rec-019`, `rec-023`)**: Added shared `--header-height` (`64px`/`80px`), `scroll-padding-top`, translucent adaptive navbar backing, and `pt-[var(--header-height)]` clearance inside every stage/section.
4. **3D Studio Cropping & Scroll Trap (`rec-021`)**: Defaulted `#studio` to verified `Studio Photography` (`ProductViewer`) and repaired `ProductStudio` with `Box3` camera auto-fitting (~74% bottle height, ~13% padding), external leader-line pins, and click-to-activate zoom.
5. **Footer Bottle Clipping (`rec-023`)**: Scoped `PersistentProduct` strictly inside `#story-stage` (docking before `#studio`), and gave `#ending` its own in-flow bottle scrolling cleanly above `Footer`.
6. **Non-Dip Video Handoff**: Introduced `glora-product-main.webp` over frame 720 (`0.94–0.965`) before crossfading `glora-final-backdrop.webp` underneath (`0.955–0.985`).

## 2. Observed Test Results

### Asset Cleanup & 5-Background Validation — PASSED
- Connected-component alpha inspection on `Glora Lichi white hand wash bottle-1.png`, `-2.png`, and `-3.png` verified `pumpMinA >= 250` (`0` pump holes) and stripped `7–9` detached outer specks.
- Visually inspected `products_validation_sheet.png` across Black (`#000000`), Burgundy (`#19090D`), Pearl White (`#FFF9F3`), Pink (`#F4C9D8`), and Checkerboard backgrounds: zero halos, zero pump holes, consistent `620×1524` centering.
- Recursive `Select-String` across `src/` verified `0` references to obsolete `glora-bottle-*` filenames and `0` prohibited commercial strings.

### Static Analysis, Unit Suite & Production Build — PASSED (Comprehensive Audit Complete)
- **`npx tsc --noEmit`**: Passed (`0` errors).
- **`npm run lint`**: Passed (`0` errors, `0` warnings).
- **`npm test`**: `9/9` tests passed in `281.19ms` across [tests/images.test.mjs](../../tests/images.test.mjs), [tests/video.test.mjs](../../tests/video.test.mjs), [tests/bottle-placement.test.mjs](../../tests/bottle-placement.test.mjs), and [tests/content-seo.test.mjs](../../tests/content-seo.test.mjs).
- **`npm run build` (Next.js 16.5.1 Turbopack)**: Compiled in `857ms` (TypeScript `2.5s`, static prerender `260ms`) and prerendered `/`, `/_not-found`, `/robots.txt`, and `/sitemap.xml`.

### Live Server HTTP Probes (`http://localhost:3000`) — PASSED (`11/11`)
- `GET /` → `200` (`67,478` chars; verified JSON-LD, `og:image`, `250 ml`, `GLORA ENTERPRISES`, `11/11/2029`, `6263184747`, `gloraenterprises8@gmail.com`, `Thank you for choosing us.`, benefits, ingredients, ritual steps).
- `HEAD /robots.txt`, `/sitemap.xml`, `/images/products/glora-product-{main,front,back}.webp`, `/images/glora-final-backdrop.webp`, `/frames/glora/frame-{0001,0360,0720}.webp`, and `/videos/glora-hero.mp4` → all `200`.
- Full audit reports saved to [17-FINAL-QA-REPORT.md](17-FINAL-QA-REPORT.md), [18-BUG-FIX-REPORT.md](18-BUG-FIX-REPORT.md), and [19-PERFORMANCE-REPORT.md](19-PERFORMANCE-REPORT.md).

### Automated Chrome DevTools Multi-Viewport Run — NOT RUN (BLOCKED)
- Automated browser inspection via `chrome_devtools` MCP could not connect because Google Chrome remote debugging was not active (`C:\Users\cmedh\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` missing).
- **Local Verification Note**: Live production server is running at `http://localhost:3000` for direct browser inspection. In development (`npm run dev`), append `?debugLayout=1` to inspect live bounding boxes and automated `getBoundingClientRect()` collision checks via `CollisionDebugger`.
