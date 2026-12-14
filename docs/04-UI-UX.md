# 04 — UI / UX Architecture

## 1. Visitor Journey
1. **Arrival (`#experience`)**: Full-bleed dark burgundy silk frame (`frame-0001`) immediately visible. Minimal serif headline *"The Art of Everyday Elegance."* + subtle champagne scroll cue + Skip Intro button.
2. **Scroll-Directed Film (Chapters 01–07)**: Visitor scrubs through 30 seconds of luxury film—silk parting, bottle emergence, lychee splash, studio poise, nozzle drop macro, exploded mechanism, reassembly, and left-negative-space Signature Reveal with *"Discover Glora"* CTA.
3. **Seamless Handoff → Brand Story (`#brand-story`)**: Bottle steps out of the film onto the right side over rose-bronze warmth while *"Soft Hands. Healthy Skin."* animates in on the left.
4. **Botanical Immersion (`#lichi-experience`)**: Bottle arcs smoothly to the left; *"The Essence of Lichi."* appears on the right amidst multi-depth lychee fruit, leaves, and droplets.
5. **Interactive Discovery (`#benefits`)**: Bottle centers over soft blush; 3 interactive champagne hotspots (*Moisturizing Formula*, *Gentle on Skin*, *pH Balanced*) invite click/tap/keyboard inspection without obscuring the Glora crest.
6. **Formula Transparency (`#ingredients`)**: Bottle glides right onto luminous pearl-white; *"Inside Every Drop."* presents the 8 verified ingredients in a refined editorial layout.
7. **Ritual Guidance (`#how-to-use`)**: Bottle moves left; *"Your Daily Ritual."* sequences steps `01. Pump`, `02. Lather`, `03. Rinse` alongside synchronized nozzle-drop imagery.
8. **Interactive Studio (`#studio`)**: Dedicated interactive showcase allowing visitors to inspect the product in a 3D lighting stage or switch to verified Front/Back studio photography with zoom and concealed commercial footer.
9. **Signature Ending (`#ending`)**: Bottle settles on the right over polished warm marble; *Glora® Lichi White Hand Wash · Net Volume: 250 ml* with *Explore Ingredients* and *Explore Again*.

## 2. Adaptive Navigation Header
- **Desktop Height**: `80px`; **Mobile Height**: `64px`.
- **Layout**: Left = Glora® crest & wordmark; Center = `Experience`, `Benefits`, `Ingredients`, `How to Use`; Right = `Explore Product` hairline CTA + Mobile drawer trigger (`< 1024px`).
- **Polarity Adaptation**: Automatically transitions text/border polarity between **Ivory (`#FFF9F3`)** over dark hero/rose-bronze sections and **Deep Burgundy (`#290B16`)** over soft blush, pearl-white, and marble sections.

## 3. Wireframe Zones (Desktop 12-Column Grid)
- **Hero Stage**: `100vw × 100vh` sticky container inside `900vh` scroll track; safe left-third editorial column for Chapter 07 (`cols 1–5`), bottle occupying `cols 7–11`.
- **Alternating Story Bands**: Each band spans `min-height: 115vh–140vh` with generous vertical breathing room (`py-24` to `py-32`), keeping text restricted to the opposite 5 columns (`cols 1–5` or `cols 8–12`) while the persistent travelling bottle occupies the opposing side or center stage.
- **Mobile Layout (`< 768px`)**: Stacked vertical rhythm—the travelling bottle stage occupies the upper `42vh` focal zone (reduced lateral travel) while copy panels occupy the lower half over a subtle backdrop gradient so text never crosses the bottle.

## 4. Interaction States & Accessibility
- **Hotspots**: Idle pulse ring (suppressed under reduced-motion), hover/focus champagne halo, active expanded annotation card with `Escape` key and close button support.
- **Buttons**: Hairline champagne border + subtle silk fill wipe on hover, crisp `2px` champagne focus ring (`outline-offset: 3px`).
- **Mobile Drawer**: Full-height backdrop-blurred burgundy sheet with focus trap, `Escape` dismissal, and smooth scroll-to-section closure.
