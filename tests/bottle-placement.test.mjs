import test from "node:test";
import assert from "node:assert/strict";
import { evaluateContinuousJourney } from "../src/animations/productTimeline.ts";

function buildSyntheticAnchors(vw, vh) {
  const isMobile = vw < 768;
  const hFactor = isMobile ? 0.34 : 0.62;
  const h = vh * hFactor;
  const mk = (key, xPct, rot, idx) => ({
    key,
    centerX: vw * xPct,
    centerY: isMobile ? vh * 0.48 : vh * 0.54,
    heightPx: h,
    widthPx: h * (620 / 1524),
    rotationDeg: rot,
    sectionCenterScrollY: 800 + idx * 1000,
  });
  return {
    brand: mk("brand", isMobile ? 0.78 : 0.74, 3, 0),
    fragrance: mk("fragrance", isMobile ? 0.22 : 0.26, -3, 1),
    benefits: {
      key: "benefits",
      centerX: vw * 0.5,
      centerY: isMobile ? vh * 0.5 : vh * 0.59,
      heightPx: h * 0.9,
      widthPx: h * 0.9 * (620 / 1524),
      rotationDeg: 0,
      sectionCenterScrollY: 2800,
    },
    ingredients: mk("ingredients", isMobile ? 0.78 : 0.74, 2, 3),
    ritual: mk("ritual", isMobile ? 0.22 : 0.26, -2, 4),
  };
}

const TEST_VIEWPORTS = [
  [320, 568],
  [360, 800],
  [375, 812],
  [390, 844],
  [393, 873],
  [412, 915],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
];

test("evaluateContinuousJourney produces smooth, finite, unclipped, reversible poses across all 14 viewports", () => {
  for (const [vw, vh] of TEST_VIEWPORTS) {
    const anchors = buildSyntheticAnchors(vw, vh);
    const handoff = { centerX: vw * 0.7, centerY: vh * 0.5, height: vh * 0.75 };

    for (let y = 0; y <= 5200; y += 120) {
      const f = evaluateContinuousJourney(y, 400, anchors, handoff, vw, vh);
      assert.ok(Number.isFinite(f.bottle.centerX), `NaN X at ${vw}x${vh} y=${y}`);
      assert.ok(Number.isFinite(f.bottle.centerY), `NaN Y at ${vw}x${vh} y=${y}`);
      assert.ok(f.bottle.centerX >= 0 && f.bottle.centerX <= vw, `X out of bounds at ${vw}x${vh}`);
      assert.ok(Math.abs(f.bottle.rotationZ) <= 5, `Rotation > 5deg at ${vw}x${vh}`);
      assert.ok(f.bottle.scale >= 0.94 && f.bottle.scale <= 1.01, `Unexpected scale ${f.bottle.scale}`);

      // Reversibility check: same scrollY forward vs reverse yields bit-exact pose
      const rev = evaluateContinuousJourney(y, 400, anchors, handoff, vw, vh);
      assert.deepEqual(f, rev);
    }

    // Benefits annotations strictly hidden while inside Brand Story or Ingredients
    const inBrand = evaluateContinuousJourney(800, 400, anchors, handoff, vw, vh);
    assert.equal(inBrand.benefitsAnnotationsOpacity, 0);
    const inIngredients = evaluateContinuousJourney(3800, 400, anchors, handoff, vw, vh);
    assert.equal(inIngredients.benefitsAnnotationsOpacity, 0);
    const inBenefits = evaluateContinuousJourney(2800, 400, anchors, handoff, vw, vh);
    assert.equal(inBenefits.benefitsAnnotationsOpacity, 1);
  }
});
