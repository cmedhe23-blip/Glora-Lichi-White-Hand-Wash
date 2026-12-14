# 12 — SEO, Metadata & Structured Data

## 1. Semantic HTML Structure
- Single `<h1>` reserved for the primary brand launch headline (*"Glora Lichi White Hand Wash"* / *"The Art of Everyday Elegance."*).
- Ordered `<h2>` / `<h3>` hierarchy across `#brand-story`, `#lichi-experience`, `#benefits`, `#ingredients`, `#how-to-use`, `#studio`, and `#ending`.
- All essential product facts (brand name, product title, tagline, `250 ml` volume, benefits, 8-ingredient list, 3-step ritual) exist in semantic server-rendered HTML—never trapped exclusively inside `<canvas>` or WebGL.

## 2. Metadata & Open Graph (`src/app/layout.tsx`)
- **Title**: `Glora® — Lichi White Hand Wash | The Essence of Elegance`
- **Description**: `Discover Glora Lichi White Hand Wash (250 ml) — Soft Hands. Healthy Skin. A refreshing Lichi fragrance with a moisturizing, gentle, pH-balanced formula.`
- **Open Graph**: `type: "website"`, `title`, `description`, `images: ["/images/glora-lifestyle-studio.webp"]`.
- **Twitter Card**: `summary_large_image`.

## 3. Product Structured Data (Verified Facts Only)
JSON-LD `Product` schema embedded in `page.tsx`:
- `name`: `Glora Lichi White Hand Wash`
- `brand`: `Glora`
- `description`: `Gentle yet effective hand wash with refreshing Lichi fragrance. Moisturizing Formula, Gentle on Skin, pH Balanced. Net Volume: 250 ml.`
- `size`: `250 ml`
- `image`: `/images/glora-bottle-front.png`, `/images/glora-lifestyle-studio.webp`
- *Strict compliance*: No `offers`, `price`, `priceCurrency`, or `aggregateRating` fields invented.

## 4. Technical SEO Files
- `src/app/sitemap.ts` -> `/sitemap.xml`
- `src/app/robots.ts` -> `/robots.txt`
