// Grade and crop every source photo to one look, and write a manifest with
// sizes and blur placeholders. Run: npm run images
// Source: assets-src/photos/*.jpg (free-licence stock, see CREDITS.md)
// Output: public/images/shots/*.jpg + src/content/image-manifest.json
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src/photos";
const OUT = "public/images/shots";
const MANIFEST = "src/content/image-manifest.json";

// name: [source file, ratio w, ratio h, output width, crop position]
const JOBS = {
  "cat-apples-4x3": ["cat-apples.jpg", 4, 3, 1200, "centre"],
  "cat-guava-4x3": ["cat-guava.jpg", 4, 3, 1200, "centre"],
  "cat-citrus-4x3": ["cat-citrus.jpg", 4, 3, 1200, "centre"],
  "cat-exotics-4x3": ["cat-exotics.jpg", 4, 3, 1200, "centre"],
  "cat-vegetables-4x3": ["cat-vegetables.jpg", 4, 3, 1200, "centre"],
  "cat-seasonal-4x3": ["cat-seasonal.jpg", 4, 3, 1200, "centre"],
  // vehicle rears blurred so no number plate is legible
  "night-dock-16x9": ["night-dock.jpg", 16, 9, 2000, "centre", [[0.44, 0.3, 0.66, 0.46], [0.66, 0.38, 0.88, 0.53]]],
  "mandi-crates-3x2": ["mandi-crates.jpg", 3, 2, 2000, "centre"],
  "farm-gate-3x2": ["farm-gate.jpg", 3, 2, 2000, "centre"],
  "grading-table-4x5": ["grading-table.jpg", 4, 5, 1200, "centre"],
  "pack-line-4x5": ["pack-line.jpg", 4, 5, 1200, "centre"],
  "hero-produce-4x3": ["hero-produce.jpg", 4, 3, 1600, "centre"],
};

/** One grade for all: warm cream lift, olive-leaning shadows, a little less saturation. */
async function grade(input, w, h) {
  const base = sharp(input)
    .rotate()
    .resize(w, h, { fit: "cover", position: "attention" })
    .modulate({ saturation: 0.86, brightness: 1.01 })
    // warm: lift red slightly, pull blue down
    .recomb([
      [1.03, 0.02, 0],
      [0.01, 1.0, 0.0],
      [0, 0.02, 0.9],
    ])
    .gamma(1.06);
  const buf = await base.toBuffer();
  // cream wash in highlights (soft-light) and olive in shadows (multiply), both low alpha
  const cream = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 246, g: 237, b: 224, alpha: 0.18 } } }).png().toBuffer();
  const olive = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 94, g: 110, b: 60, alpha: 0.07 } } }).png().toBuffer();
  return sharp(buf)
    .composite([
      { input: cream, blend: "soft-light" },
      { input: olive, blend: "multiply" },
    ])
    .jpeg({ quality: 86, mozjpeg: true });
}

await fs.mkdir(OUT, { recursive: true });
const manifest = {};
for (const [name, [file, rw, rh, width, , blurBoxes = []]] of Object.entries(JOBS)) {
  const src = path.join(SRC, file);
  try {
    await fs.access(src);
  } catch {
    console.warn(`skip ${name}: ${src} missing`);
    continue;
  }
  const height = Math.round((width * rh) / rw);
  const out = path.join(OUT, `${name}.jpg`);
  let graded = await (await grade(src, width, height)).toBuffer();
  if (blurBoxes.length) {
    // Feathered blur: a blurred copy shown through a soft-edged mask.
    const rects = blurBoxes
      .map(([x0, y0, x1, y1]) => `<rect x="${x0 * width}" y="${y0 * height}" width="${(x1 - x0) * width}" height="${(y1 - y0) * height}" rx="40" fill="#fff"/>`)
      .join("");
    const mask = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#000"/>${rects}</svg>`))
      .blur(28)
      .extractChannel(0)
      .raw()
      .toBuffer();
    const soft = await sharp(graded).blur(9).removeAlpha().raw().toBuffer();
    const blurred = await sharp(soft, { raw: { width, height, channels: 3 } })
      .joinChannel(mask, { raw: { width, height, channels: 1 } })
      .png()
      .toBuffer();
    graded = await sharp(graded).composite([{ input: blurred }]).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  }
  await fs.writeFile(out, graded);
  const blur = await sharp(out).resize(16, Math.round((16 * rh) / rw)).blur(1).jpeg({ quality: 50 }).toBuffer();
  manifest[name] = {
    src: `/images/shots/${name}.jpg`,
    width,
    height,
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
  };
  console.log(`${name}: ${width}x${height}`);
}
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`wrote ${MANIFEST}`);
