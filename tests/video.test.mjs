import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  computeCoverDrawRect,
  getActiveChapter,
  getFrame720BottleViewportRect,
  getSceneFocalX,
  progressToFrameIndex,
} from "../src/animations/heroTimeline.ts";

const ROOT = process.cwd();

test("all 720 hero WebP frames and master 30s MP4 video exist", () => {
  const mp4 = path.join(ROOT, "public/videos/glora-hero.mp4");
  assert.ok(fs.existsSync(mp4), "Missing public/videos/glora-hero.mp4");
  assert.ok(fs.statSync(mp4).size > 20_000_000, "Master MP4 smaller than expected");

  for (let i = 1; i <= 720; i += 1) {
    const framePath = path.join(
      ROOT,
      `public/frames/glora/frame-${String(i).padStart(4, "0")}.webp`
    );
    assert.ok(fs.existsSync(framePath), `Missing frame ${i}`);
  }
});

test("progressToFrameIndex maps [0..1] cleanly to [1..720] in both directions", () => {
  assert.equal(progressToFrameIndex(-0.1), 1);
  assert.equal(progressToFrameIndex(0), 1);
  assert.equal(progressToFrameIndex(0.5), 361);
  assert.equal(progressToFrameIndex(1), 720);
  assert.equal(progressToFrameIndex(1.2), 720);
});

test("Chapter 01..07 progression and portrait focal pan work smoothly", () => {
  assert.equal(getActiveChapter(0.05).number, "01");
  assert.equal(getActiveChapter(0.2).number, "02");
  assert.equal(getActiveChapter(0.35).number, "03");
  assert.equal(getActiveChapter(0.5).number, "04");
  assert.equal(getActiveChapter(0.6).number, "05");
  assert.equal(getActiveChapter(0.75).number, "06");
  assert.equal(getActiveChapter(0.95).number, "07");

  assert.equal(getSceneFocalX(0.5, 16 / 9), 0.5);
  assert.equal(getSceneFocalX(0.5, 390 / 844), 0.5);
  assert.equal(getSceneFocalX(1, 390 / 844), 0.69);

  const coverMobile = computeCoverDrawRect(390, 844, 0.69);
  assert.ok(coverMobile.dh >= 844 && coverMobile.dw > 390);

  const f720Mobile = getFrame720BottleViewportRect(390, 844);
  assert.ok(f720Mobile.centerX > 0 && f720Mobile.centerX < 390);
});
