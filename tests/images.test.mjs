import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readWebpDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  assert.equal(buf.subarray(0, 4).toString("ascii"), "RIFF", `${filePath} not RIFF`);
  assert.equal(buf.subarray(8, 12).toString("ascii"), "WEBP", `${filePath} not WEBP`);
  const chunk = buf.subarray(12, 16).toString("ascii");
  if (chunk === "VP8X") {
    const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { w, h };
  }
  if (chunk === "VP8L") {
    const b0 = buf[21];
    const b1 = buf[22];
    const b2 = buf[23];
    const b3 = buf[24];
    const bits = b0 | (b1 << 8) | (b2 << 16) | (b3 << 24);
    const w = (bits & 0x3fff) + 1;
    const h = ((bits >> 14) & 0x3fff) + 1;
    return { w, h };
  }
  throw new Error(`Unsupported WebP chunk ${chunk} in ${filePath}`);
}

test("normalized 620x1524 product WebPs exist and have matching dimensions", () => {
  const files = [
    "public/images/products/glora-product-main.webp",
    "public/images/products/glora-product-front.webp",
    "public/images/products/glora-product-back.webp",
  ];
  for (const rel of files) {
    const abs = path.join(ROOT, rel);
    assert.ok(fs.existsSync(abs), `Missing product asset: ${rel}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 50_000, `Unexpectedly small WebP asset ${rel}: ${stat.size}B`);
    const { w, h } = readWebpDimensions(abs);
    assert.equal(w, 620, `${rel} width expected 620, got ${w}`);
    assert.equal(h, 1524, `${rel} height expected 1524, got ${h}`);
  }
});

test("supporting editorial assets exist", () => {
  const required = [
    "public/images/glora-final-backdrop.webp",
    "public/images/glora-lotus-logo.webp",
    "public/images/glora-lifestyle-studio.webp",
    "public/images/pump-closeup.webp",
  ];
  for (const rel of required) {
    const abs = path.join(ROOT, rel);
    assert.ok(fs.existsSync(abs), `Missing supporting asset: ${rel}`);
    assert.ok(fs.statSync(abs).size > 5_000, `Empty asset: ${rel}`);
  }
});

test("no obsolete standalone bottle asset references remain in src/", () => {
  const banned = ["glora-bottle-front", "glora-bottle-back", "glora-product.webp", "glore.webp"];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|css|js|mjs)$/.test(entry.name)) {
        const text = fs.readFileSync(full, "utf8");
        for (const token of banned) {
          assert.ok(!text.includes(token), `Stale token ${token} found in ${full}`);
        }
      }
    }
  };
  walk(path.join(ROOT, "src"));
});
