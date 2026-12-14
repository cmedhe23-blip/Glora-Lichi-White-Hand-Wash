# 08 — Sitemap & Navigation Architecture

## 1. Route Structure
- `/` — Primary Glora Lichi White Hand Wash Launch Experience (Single-Page Editorial Storytelling App)
- `/sitemap.xml` — Dynamic Next.js App Router metadata sitemap
- `/robots.txt` — Dynamic crawler directives

## 2. Section Hierarchy & Anchor IDs
| Order | Section ID | Title / Role | Nav Destination |
|---|---|---|---|
| 01 | `#experience` | Scroll-Controlled 720-Frame Cinematic Hero (Chapters 01–07) | **Experience** |
| 02 | `#handoff-bridge` | Seamless Video-to-Website Bottle Transition Bridge | — |
| 03 | `#brand-story` | Brand Story (*"Soft Hands. Healthy Skin."*) | — |
| 04 | `#lichi-experience` | Lichi Fragrance World (*"The Essence of Lichi."*) | — |
| 05 | `#benefits` | Interactive Product Benefits & Champagne Hotspots | **Benefits** |
| 06 | `#ingredients` | Formula Exploration (*"Inside Every Drop."*) | **Ingredients** |
| 07 | `#how-to-use` | Daily Ritual (*"Your Daily Ritual."*) | **How to Use** |
| 08 | `#studio` | Interactive 3D Studio & Verified Photo Viewer | **Explore Product** |
| 09 | `#ending` | Signature Marble Ending (*Explore Ingredients* / *Explore Again*) | — |

## 3. Navigation Actions
- **Header Center Links**: Smooth-scroll via Lenis to `#experience` (or top `0`), `#benefits`, `#ingredients`, `#how-to-use`.
- **Header Right CTA**: `Explore Product` scrolls smoothly to `#studio`.
- **Hero Skip Intro**: Advances past the `900vh` pinned track directly to `#brand-story`.
- **Hero Chapter 07 CTA (`Discover Glora`)**: Navigates smoothly into `#brand-story`.
- **Signature Ending CTAs**:
  - `Explore Ingredients` → `#ingredients`
  - `Explore Again` → scrolls to `0` (`#experience` frame `0001`) without autoplaying.
