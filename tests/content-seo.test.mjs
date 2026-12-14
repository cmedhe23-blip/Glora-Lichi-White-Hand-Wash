import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  APPROVED_INGREDIENTS,
  COMPANY_INFO,
  DAILY_RITUAL_STEPS,
  NAV_LINKS,
  PRODUCT_BENEFITS,
  PRODUCT_INFO,
  STORY_ANCHORS,
} from "../src/data/product.ts";

const ROOT = process.cwd();

test("approved product, company, ingredient, benefit, and ritual data integrity", () => {
  assert.equal(PRODUCT_INFO.brand, "Glora®");
  assert.equal(PRODUCT_INFO.name, "Glora Lichi White Hand Wash");
  assert.equal(PRODUCT_INFO.volume, "250 ml");
  assert.equal(PRODUCT_INFO.tagline, "Soft Hands. Healthy Skin.");

  assert.equal(COMPANY_INFO.companyName, "GLORA ENTERPRISES");
  assert.equal(COMPANY_INFO.manufacturedBy, "Glora Enterprises");
  assert.equal(COMPANY_INFO.mrp, "120");
  assert.equal(COMPANY_INFO.batchNumber, "1");
  assert.equal(COMPANY_INFO.manufacturingDate, "11/11/2029");
  assert.equal(COMPANY_INFO.customerCareNumber, "6263184747");
  assert.equal(COMPANY_INFO.email, "gloraenterprises8@gmail.com");

  assert.deepEqual(
    APPROVED_INGREDIENTS.map((i) => i.name),
    ["SLES", "CAPB", "Glycerin", "Fragrance", "Colour", "Preservative", "Citric Acid", "Aqua"]
  );
  for (const ing of APPROVED_INGREDIENTS) {
    assert.ok(!/%/.test(ing.role), `Unexpected percentage in ${ing.name}`);
  }

  assert.deepEqual(
    PRODUCT_BENEFITS.map((b) => b.title),
    ["Moisturizing Formula", "Gentle on Skin", "pH Balanced"]
  );
  assert.deepEqual(
    DAILY_RITUAL_STEPS.map((s) => s.title),
    ["Pump", "Lather", "Rinse"]
  );
});

test("navigation targets, story anchors, favicon, sitemap, and robots exist cleanly", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/favicon.ico")));
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/sitemap.ts")));
  assert.ok(fs.existsSync(path.join(ROOT, "src/app/robots.ts")));
  assert.equal(NAV_LINKS.length, 4);
  assert.equal(STORY_ANCHORS.length, 5);
});
