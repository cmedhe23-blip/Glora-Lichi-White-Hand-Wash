<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Glora Project Rules & Restrictions

### Brand & Product Integrity
- **Brand**: `Glora®` — **Product**: `Glora Lichi White Hand Wash` — **Tagline**: `Soft Hands. Healthy Skin.` — **Volume**: `250 ml`.
- Preserve the exact original bottle silhouette, white pump, transparent bottle, magenta lotus crest, and label typography. Never redesign the packaging.
- Only use the supplied `30s` (`720`-frame) video (`public/videos/glora-hero.mp4`) and extracted WebP sequence (`public/frames/glora/`). Never substitute the legacy 150-frame zip.

### Approved Product & Commercial Details
- **Brand**: `Glora®` — **Product**: `Glora Lichi White Hand Wash` — **About Product**: `Handwash` — **Tagline**: `Soft Hands. Healthy Skin.` — **Volume**: `250 ml`.
- Owner-approved packaging & customer-care details permitted in Product Details (`ProductViewer`) and `Footer`:
  - **Company Name / Manufactured by**: `GLORA ENTERPRISES` / `Glora Enterprises`
  - **MRP**: `120` | **Batch Number**: `1` | **Date of Manufacturing**: `11/11/2029` | **Best Before**: `24 Months From The Date Of Manufacturing`
  - **Customer Care Number**: `6263184747` | **Email**: `gloraenterprises8@gmail.com` | **Closing Note**: `Thank you for choosing us.`
- Still never fabricate unverified certifications, discounts, fake testimonials, ingredient percentages/quantities, or medical/antibacterial claims.
- Only list verified ingredients: `SLES`, `CAPB`, `Glycerin`, `Fragrance`, `Colour`, `Preservative`, `Citric Acid`, `Aqua`.
- Lychee imagery represents the refreshing Lichi fragrance—never claim natural lychee extract.

### Animation & Architecture Rules
- Use one synchronized animation system: **GSAP (`ScrollTrigger`, `MotionPathPlugin`) + Lenis**.
- Keep decoded hero frames in a bounded cache (`MAX_CACHE <= 110`); never load all 720 decoded frames into memory at once.
- Never show duplicate bottles during the video-to-website handoff or between storytelling sections.
- Respect `prefers-reduced-motion: reduce` with an accessible static editorial experience.

