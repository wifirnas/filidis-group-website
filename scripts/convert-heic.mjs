/**
 * Convert iPhone HEIC photos in a project folder to web-ready PNGs.
 *
 *   node scripts/convert-heic.mjs "public/yliko/Gkizi,Lokridos" [--max=2048]
 *
 * - Decodes HEIC with `heic-convert` (sharp's bundled libvips cannot read HEVC).
 * - Resizes with sharp so the long edge is at most --max px (default 2048),
 *   which keeps PNGs a sane size; next/image still serves WebP/AVIF to browsers.
 * - Writes 1.png, 2.png, … in capture-name order next to the originals,
 *   then moves the originals into a `heic/` subfolder (same layout as Marousi).
 */
import fs from "node:fs/promises";
import path from "node:path";
import convert from "heic-convert";
import sharp from "sharp";

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
const max = Number(args.find((a) => a.startsWith("--max="))?.split("=")[1] ?? 2048);

if (!dir) {
  console.error('Usage: node scripts/convert-heic.mjs "<folder>" [--max=2048]');
  process.exit(1);
}

const files = (await fs.readdir(dir))
  .filter((f) => /\.heic$/i.test(f))
  .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

if (files.length === 0) {
  console.log(`No .heic files in ${dir}`);
  process.exit(0);
}

const heicDir = path.join(dir, "heic");
await fs.mkdir(heicDir, { recursive: true });

let n = 0;
for (const file of files) {
  n += 1;
  const src = path.join(dir, file);
  const out = path.join(dir, `${n}.png`);
  const input = await fs.readFile(src);
  // libheif applies the HEIC rotation, so the decoded pixels are already upright.
  const decoded = await convert({ buffer: input, format: "PNG" });
  await sharp(Buffer.from(decoded))
    .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(out);
  await fs.rename(src, path.join(heicDir, file));
  const { size } = await fs.stat(out);
  console.log(`${file} -> ${n}.png (${(size / 1024 / 1024).toFixed(1)} MB)`);
}
console.log(`Done: ${n} files in ${dir}`);
