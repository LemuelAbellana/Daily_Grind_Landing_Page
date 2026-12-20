// Stand-in layers for the HaircutStory scene, cut from the real fade-2 photo with sharp.
// Replace with Nano Banana layers (scripts/nano-layers.mjs) once they exist.
// Run: node scripts/make-layers.mjs
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import assert from "node:assert/strict";

const SRC = "public/images/services/fade-2-1280.webp"; // 1280x1024, rear view of a fade
const OUT = "public/images/layers";
const W = 1024;
const H = 1280; // 4:5 portrait, every layer full canvas so they stack at 0,0

// 4:5 crop centred on the head (head centre is about x=440 in the source).
const crop = await sharp(SRC)
  .extract({ left: 30, top: 0, width: 819, height: 1024 })
  .toBuffer();
const sized = (img) => sharp(img).resize(W, H);
const gray = await sized(crop).grayscale().toBuffer();

await mkdir(OUT, { recursive: true });
const webp = { quality: 72, alphaQuality: 80, effort: 6 };
const layers = {
  // Back plate: the whole crop, blurred and darkened, so the head reads as "not cut yet".
  plate: sharp(gray).blur(14).modulate({ brightness: 0.6 }),
  // The real finished photo; HaircutLayers slices it into bands that land bottom to top.
  finish: sharp(gray),
};

let total = 0;
for (const [name, img] of Object.entries(layers)) {
  const file = `${OUT}/fade-${name}-1024.webp`;
  await img.webp(webp).toFile(file);
  const meta = await sharp(file).metadata();
  assert.equal(meta.width, W);
  assert.equal(meta.height, H);
  total += (await stat(file)).size;
}

// Flat finished poster (kept in colour; CSS grayscale on the page, like the other photos).
for (const w of [1280, 640]) {
  await sharp(crop)
    .resize(w, (w * 5) / 4)
    .webp({ quality: 78 })
    .toFile(`${OUT}/fade-poster-${w}.webp`);
}

console.warn(`layers total ${Math.round(total / 1024)} KB`);
assert.ok(total < 700 * 1024, "layer set must stay under ~700 KB");
