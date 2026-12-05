// Builds the Feed's local cover images in public/images/blog/ (Figma The
// Feed, cards 463:13 / 465:182..465:427; DESIGN-SYSTEM.md, "The Feed") from
// their Figma image fills, the full-resolution originals, vendored in
// design-assets/figma/blog/cards/sources/ (each file's SHA-1 is its Figma
// image hash). They replace 382 x 378 one-times exports of the desktop
// cards, which every card drew upscaled.
//
// - <slug>.png: each card's cover. The card's frame is 378 tall and from
//   about 300 (tablet columns) to 767 (phones) wide, and the image is drawn
//   `object-cover`, centred. So each is the original cut to the desktop
//   card's Figma view (its fill's crop, or for FILL the centred cover of
//   the 381 x 378 node) in height, and widened evenly about that view's
//   centre (as far as the photo goes, to 3:2 at most, what the cards'
//   `sizes` assumes) so wider frames show more of the photo with the same
//   centre. The desktop card then shows Figma's view. Rendered no taller
//   than 1134 (3x the frame), never enlarged.
// - featured.png: How to Give a Khutbah's article and featured hero, the
//   same photo (its card's original), framed as before (the region the
//   earlier 1440 x 1024 export showed), at the original's full resolution.
//
// The paths are the posts' `image` / `heroImage` (src/lib/blog.ts), so the
// data is unchanged. PNG, as those paths are.
//
//   node scripts/blog-card-assets.mjs
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("sharp");
const SOURCES = "design-assets/figma/blog/cards/sources";
const OUT = "public/images/blog";

/* Figma's desktop card node: 381 x 378. */
const NODE = { width: 381, height: 378 };
const MAX_HEIGHT = 378 * 3;
const MAX_RATIO = 3 / 2;

/*
 * Figma's NOISE effect on every card and the hero (monotone, black at 24%,
 * size 0.5): the Feed draws no live grain, so the earlier exports carried it
 * baked in (the photos read about 12% darker), and so do these. Each grain
 * darkens its pixels by one random amount, uniform from 0 to `alpha`, the
 * same on every channel (as scripts/about-leadership-assets.mjs measured
 * against Figma's own export); `size` is in CSS px.
 */
const NOISE = { alpha: 0.24, size: 0.5 };

/* A small seeded generator (mulberry32), so the grain is the same each run. */
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* The image (`density` pixels per CSS px) with the grain over it, as PNG. */
async function grained(image, density, name, file) {
  const { data, info } = await image
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const grain = Math.max(1, Math.round(NOISE.size * density));
  const next = random(
    [...name].reduce(
      (hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619),
      2166136261,
    ),
  );
  const columns = Math.ceil(width / grain);
  const keep = new Float32Array(columns * Math.ceil(height / grain));
  for (let i = 0; i < keep.length; i++) keep[i] = 1 - NOISE.alpha * next();
  for (let y = 0; y < height; y++) {
    const row = Math.floor(y / grain) * columns;
    for (let x = 0; x < width; x++) {
      const factor = keep[row + Math.floor(x / grain)];
      const i = (y * width + x) * 3;
      data[i] = Math.round(data[i] * factor);
      data[i + 1] = Math.round(data[i + 1] * factor);
      data[i + 2] = Math.round(data[i + 2] * factor);
    }
  }
  return sharp(data, { raw: { width, height, channels: 3 } })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(file);
}

/*
 * Each card's fill on its desktop node. CROP: the image transform's scale
 * and offset ([sx, tx], [sy, ty]: the node shows x tx..tx+sx, y ty..ty+sy of
 * the photo, in 0-1 units). FILL: centred cover.
 */
const CARDS = [
  {
    slug: "khutbah",
    file: "khutbah.jpg",
    crop: [
      [0.66252, 0.116618],
      [0.986945, 0.007833],
    ],
  },
  {
    slug: "mental-health",
    file: "mental-health.png",
    crop: [
      [0.616137, 0.118582],
      [0.924205, 0.01956],
    ],
  },
  {
    slug: "judgement-stigma",
    file: "judgement-stigma.jpg",
    crop: [
      [0.517019, 0.336398],
      [1, 0],
    ],
  },
  { slug: "ramadan-survival-guide", file: "ramadan-survival-guide.jpg" },
  { slug: "black-community", file: "black-community.jpg" },
  { slug: "american-muslims", file: "american-muslims.jpg" },
  { slug: "palestine-resources", file: "palestine-resources.jpg" },
];

/* The desktop card's view of the photo, in its pixels. */
function view({ crop }, width, height) {
  if (crop) {
    const [[sx, tx], [sy, ty]] = crop;
    return {
      left: tx * width,
      top: ty * height,
      width: sx * width,
      height: sy * height,
    };
  }
  const scale = Math.max(NODE.width / width, NODE.height / height);
  const w = NODE.width / scale;
  const h = NODE.height / scale;
  return { left: (width - w) / 2, top: (height - h) / 2, width: w, height: h };
}

for (const card of CARDS) {
  const path = `${SOURCES}/${card.file}`;
  const { width, height } = await sharp(path).metadata();
  const v = view(card, width, height);
  const centre = v.left + v.width / 2;
  const reach = Math.min(centre, width - centre);
  const w = Math.max(v.width, Math.min(v.height * MAX_RATIO, 2 * reach));
  const region = {
    left: Math.round(centre - w / 2),
    top: Math.round(v.top),
    width: Math.round(w),
    height: Math.round(v.height),
  };
  const outHeight = Math.min(region.height, MAX_HEIGHT);
  const info = await grained(
    sharp(path)
      .extract(region)
      .resize({ height: outHeight, kernel: "lanczos3" })
      .sharpen({ sigma: 0.5 }),
    outHeight / NODE.height,
    card.slug,
    `${OUT}/${card.slug}.png`,
  );
  console.log(
    `${card.slug}.png ${info.width} x ${info.height} (from ${region.width} x ${region.height} of ${width} x ${height})`,
  );
}

/*
 * How to Give a Khutbah's hero: the region of the original the earlier
 * export showed (its 1440 x 1024 at 1.1407 original pixels each, Figma's
 * desktop hero scale, 2400 / 2104), kept whole.
 */
const HERO = { left: 84, top: 414, width: 1643, height: 1168 };
const hero = await grained(
  sharp(`${SOURCES}/khutbah.jpg`).extract(HERO).sharpen({ sigma: 0.5 }),
  HERO.width / 1440,
  "featured",
  `${OUT}/featured.png`,
);
console.log(`featured.png ${hero.width} x ${hero.height}`);
