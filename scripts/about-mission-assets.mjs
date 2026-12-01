// Builds the About page's mission and vision photo,
// design-assets/figma/about/mission/group.webp (Figma 507:402, tablet
// 717:2363, mobile 717:2397; DESIGN-SYSTEM.md, "About mission and vision"):
// the sisters' group hug, cut out, the section's shapes showing around it.
//
// Its colour is Figma's own 3x PNG export of the desktop node (717:2341,
// 687 x 670), so the image adjustments, the 6% Landing Cyan tint and the
// grain are as in Figma; but that export comes flattened on cyan, so its
// alpha is taken from the source image (a cut-out PNG, the node's image
// fill), cropped by the fill's transform and scaled to the export. The same
// crop serves every frame (they only scale it).
//
//   node scripts/about-mission-assets.mjs <3x export of 717:2341> <source>
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("sharp");
const [exportPath, sourcePath] = process.argv.slice(2);
if (!exportPath || !sourcePath)
  throw new Error("pass the 3x export of 717:2341 and its source image");

// The fill's imageTransform: the node's box, in the source's 0-1 space.
const CROP = {
  x: 0.302734375,
  y: 0.35164836049079895,
  w: 0.443359375,
  h: 0.6483516693115234,
};

const { width, height } = await sharp(exportPath).metadata();
const source = await sharp(sourcePath).metadata();
const alpha = await sharp(sourcePath)
  .extract({
    left: Math.round(CROP.x * source.width),
    top: Math.round(CROP.y * source.height),
    width: Math.round(CROP.w * source.width),
    height: Math.min(
      Math.round(CROP.h * source.height),
      source.height - Math.round(CROP.y * source.height),
    ),
  })
  .extractChannel(3)
  .resize(width, height, { fit: "fill", kernel: "lanczos3" })
  .raw()
  .toBuffer();
// The export's colour with the cut-out's alpha, pixel by pixel (sharp's
// joinChannel dropped it).
const colour = await sharp(exportPath).removeAlpha().raw().toBuffer();
const pixels = Buffer.alloc(width * height * 4);
for (let i = 0; i < width * height; i++) {
  pixels[i * 4] = colour[i * 3];
  pixels[i * 4 + 1] = colour[i * 3 + 1];
  pixels[i * 4 + 2] = colour[i * 3 + 2];
  pixels[i * 4 + 3] = alpha[i];
}
const info = await sharp(pixels, { raw: { width, height, channels: 4 } })
  .webp({ quality: 82, alphaQuality: 90, effort: 6 })
  .toFile("design-assets/figma/about/mission/group.webp");
console.log(`group.webp ${info.width} x ${info.height}, ${info.size} bytes`);
