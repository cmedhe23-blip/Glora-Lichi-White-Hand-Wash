# 05 — Visual Design System

## 1. Color Palette & CSS Custom Properties
| Token | Hex | Role |
|---|---|---|
| `--midnight-burgundy` | `#19090D` | Primary dark hero canvas, deep shadows, obsidian contrast |
| `--deep-burgundy` | `#290B16` | Primary dark typography on light surfaces, secondary dark surfaces |
| `--cabernet` | `#350F1B` | Rich mid-dark gradients & silk accent shadows |
| `--chocolate-rose` | `#421F22` | Rose-bronze story transitions & warm dark surfaces |
| `--glora-magenta` | `#AD003F` | Brand crest accent, active focus indicators, subtle editorial rules |
| `--champagne` | `#D5BB91` | Hairline borders, hotspot connectors, key numerals, luxury trim |
| `--rose-silk` | `#F4C9D8` | Soft blush environment & delicate highlight glints |
| `--pearl-white` | `#FFF9F3` | Ivory text on dark backgrounds & luminous studio surface |
| `--warm-ivory` | `#F7EEE8` | Secondary light marble/stone environment |

## 2. Typography Scale
- **Display Serif**: `Cormorant Garamond` (weights `300`, `400`, `500`, `600`, upright & italic) via `next/font/google`.
- **Body Sans**: `Manrope` (weights `300`, `400`, `500`, `600`) via `next/font/google`.
- **Fluid Type Tokens**:
  - Hero Display: `clamp(2.75rem, 6vw, 5.75rem)` / `line-height: 1.02` / `tracking: -0.02em`
  - Section Heading: `clamp(2.25rem, 4.5vw, 4.25rem)` / `line-height: 1.06`
  - Subheading / Tagline: `clamp(1.125rem, 1.8vw, 1.5rem)`
  - Body Copy: `clamp(0.95rem, 1.1vw, 1.125rem)` / `line-height: 1.7`
  - Micro Eyebrow: `0.75rem` uppercase, `letter-spacing: 0.24em`

## 3. Spacing, Grid & Elevation
- **Base Unit**: `8px` spatial rhythm (`8, 16, 24, 32, 48, 64, 96, 128`).
- **Desktop Grid**: `12` columns, `max-width: 1440px`, horizontal gutter `24px`, outer margin `clamp(20px, 5vw, 80px)`.
- **Surface Discipline**: No heavy drop-shadows on UI cards, no neon glows, no excessive `border-radius` (max `2px–4px` architectural corners or `9999px` only for micro circular hotspot/pill triggers).
- **Contact Shadows & Lighting**: Realistic soft elliptical radial shadows beneath the floating bottle (`filter: blur(18px)`) modulated by scale/Y elevation to anchor the product in studio space.

## 4. Motion Principles
- **Single Synchronized Engine**: GSAP + ScrollTrigger + MotionPathPlugin driven by Lenis smooth scroll (`lerp: 0.085`).
- **Easing Curves**: `power3.out` for editorial reveals, `sine.inOut` for product orbital arcs, zero bouncy/elastic toy physics.
- **Controlled Restraint**: Motion serves spatial continuity and pacing; animations pause when scrolling stops during the hero scrub.
