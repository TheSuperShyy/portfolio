/**
 * Downscale + convert the project screenshots in assets/shots/.
 *
 * The uploads are full-resolution PNGs (~1.3 MB each, 19 MB total) but the
 * tiles render at ~380px wide, so they ship as 960px WebP instead — roughly a
 * 40x saving. Run this once after dropping new screenshots in:
 *
 *     npm run shots
 *
 * Source PNGs are removed after a successful convert; only the WebP files are
 * committed.
 */
import { readdir, stat, unlink } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SHOTS_DIR = "assets/shots";
const MAX_WIDTH = 960;
const QUALITY = 80;

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

const files = (await readdir(SHOTS_DIR)).filter((f) => /\.(png|jpe?g)$/i.test(f));

if (files.length === 0) {
  console.log(`No PNG/JPEG source images in ${SHOTS_DIR}/ — nothing to do.`);
  process.exit(0);
}

let before = 0;
let after = 0;
let failed = 0;

for (const file of files) {
  const src = join(SHOTS_DIR, file);
  const out = join(SHOTS_DIR, `${parse(file).name}.webp`);

  try {
    const { size: srcSize } = await stat(src);

    // withoutEnlargement: a source narrower than MAX_WIDTH is left at its own
    // width rather than being upscaled into a blurry larger file.
    await sharp(src)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);

    const { size: outSize } = await stat(out);
    await unlink(src);

    before += srcSize;
    after += outSize;
    console.log(
      `  ${file.padEnd(32)} ${kb(srcSize).padStart(9)} -> ${kb(outSize).padStart(8)}`
    );
  } catch (error) {
    failed += 1;
    console.error(`  ${file.padEnd(32)} FAILED: ${error.message}`);
  }
}

console.log(
  `\n${files.length - failed}/${files.length} converted — ${kb(before)} -> ${kb(after)}`
);
if (failed > 0) process.exitCode = 1;
