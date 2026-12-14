# 01 — Product Requirements Document (PRD)

## Project Identity
- **Project Name**: GLORA — The Essence of Elegance
- **Product**: Glora Lichi White Hand Wash (`250 ml`)
- **Tagline**: *Soft Hands. Healthy Skin.*
- **Category**: Luxury editorial digital product launch & interactive 3D/scroll-driven storytelling experience.

## 1. Product Vision
Create an immersive, couture-grade digital launch showcase for **Glora Lichi White Hand Wash**. Instead of an ordinary e-commerce storefront, the visitor directs a 30-second luxury product commercial through scroll, experiences a seamless bottle handoff from film into an interactive stage, explores botanical fragrance and formulation details, inspects the bottle inside an interactive studio, and finishes at a refined brand signature.

## 2. Core Objectives
1. **Cinematic Scroll Control**: Turn the complete 30-second (`720` frames at `24 FPS`, `1280×720`) product film into a responsive, bidirectional, scroll-scrubbed stage with instant first-frame display and zero autoplay.
2. **Seamless Video-to-Website Handoff**: Transition cleanly from the final frame of the cinematic film (bottle seated on the right marble plinth) into a persistent, independently animated transparent bottle layer with no duplicate bottles.
3. **Editorial Storytelling**: Guide visitors through Brand Story, Lichi Fragrance Experience, Interactive Product Benefits, Formula Exploration, Daily Ritual, Interactive Product Studio, and Signature Ending.
4. **Honest 3D & Product Exploration**: Offer a genuine Three.js / React Three Fiber studio presentation alongside verified front/back product inspection (with restricted commercial label regions concealed).
5. **Strict Compliance & Performance**: Adhere strictly to approved product claims and packaging fidelity while targeting LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms, and full keyboard/reduced-motion accessibility.

## 3. Target Users
- **Discerning Skincare & Home-Care Buyers**: Evaluating Glora Lichi White Hand Wash quality, fragrance identity, gentleness, and formulation.
- **Retail & Distribution Partners**: Experiencing brand positioning and visual craft.
- **Mobile & Desktop Visitors**: Expecting smooth responsiveness across `360px` to `1920px+` viewports without horizontal overflow or stalled loading.

## 4. Functional Scope
| ID | Feature | Summary |
|---|---|---|
| F-01 | Scroll-Controlled Cinematic Hero | `900vh` desktop / `600vh` mobile pinned HTML5 Canvas rendering 720 WebP frames with progressive direction-aware prefetching, 7 storyboard chapters, and an accessible Skip Intro control. |
| F-02 | Signature Video-to-Web Handoff | Spatial alignment of the isolated front bottle over frame 720, concealed/crossfaded transition to a clean studio backdrop, and reversible scroll-back handoff. |
| F-03 | Persistent Travelling Product | Single GSAP ScrollTrigger + MotionPath timeline moving the bottle across `START → RIGHT → LEFT → CENTRE → RIGHT → LEFT → CENTRE → RIGHT` with subtle arcs, rotation, and contact shadow. |
| F-04 | Brand Story & Lichi Experience | Two-column editorial narrative with line-by-line typography reveal and multi-depth botanical parallax. |
| F-05 | Interactive Benefit Hotspots | Champagne connector hotspots for *Moisturizing Formula*, *Gentle on Skin*, and *pH Balanced* with keyboard navigation and detail drawer/popover. |
| F-06 | Formula & Daily Ritual | Editorial presentation of the exact 8-ingredient list and 3-step *Pump / Lather / Rinse* ritual paired with synchronized dispensing footage/imagery. |
| F-07 | Interactive Product Studio | Reusable `ProductStudio` combining an interactive React Three Fiber glass-bottle studio scene and verified high-resolution Front/Back photography viewer with zoom & view reset. |
| F-08 | Adaptive Navigation & Signature Ending | Transparent `80px`/`64px` header adapting ink polarity (ivory on dark, burgundy on light) plus *Explore Ingredients* and *Explore Again* actions. |

## 5. Out-of-Scope & Strict Exclusions
- No pricing, MRP, discounts, cart/checkout, or promotional banners.
- No expiry dates, manufacturing dates, batch numbers, barcodes, addresses, phone numbers, or unverified certifications/testimonials.
- No fabricated ingredient percentages or antibacterial/medical claims.

## 6. Acceptance Criteria
- Complete 720-frame video scrubs smoothly forward/backward and freezes immediately when scrolling stops.
- Zero blank frames during normal or fast scrubbing via bounded LRU/windowed frame caching and nearest-decoded fallback.
- Single continuous bottle visible during handoff and section traversal (never duplicated).
- All text remains legible, never overlaps the product bottle, and respects `prefers-reduced-motion`.
- Production `next build` passes cleanly with zero TypeScript or runtime console errors.
