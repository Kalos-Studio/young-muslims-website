// Builds the Contact page's photo crops in design-assets/figma/contact/
// (Figma 479:2 desktop, 711:1517 tablet, 711:1924 mobile):
//
// - hero-{desktop,tablet,mobile}.jpg: the sisters' gathering (the hero's
//   image fill, 2295 x 1530), framed as each frame frames it. Each region
//   comes from the fill's image transform on the hero's photo blob (479:138,
//   711:1780, 711:2187): the photo is drawn at 0.7353 of its pixels on
//   desktop and tablet, 0.659 on mobile, and each crop is what the frame
//   shows down to its wave (981, 1000 and 958 deep; the tablet's and the
//   mobile's run to the photo's foot, a few pixels short).
// - cta-{desktop,tablet,mobile}.jpg: the brothers' circle in the masjid
//   (the closing CTA's image fill, 3024 x 1397), framed for ClosingCta's
//   photo layer (the section plus its drift: 1440 x 883 on desktop, 1054
//   tall below `xl`), from the fill's transform on the CTA shape (479:45,
//   711:1560, 711:1967). Desktop shows the photo's lower 1094 rows at the
//   frame's 1784 columns; tablet and mobile are the full-height strips the
//   widest screen of each shows (1279 and 767), centred where each frame
//   centres the photo, so cover-fit draws each as Figma frames it.
//
// Each crop is rendered at the size its screens draw it at the density they
// need, with Lanczos and light sharpening (as the About crops are).
//
//   node scripts/contact-assets.mjs <hero fill PNG> <CTA fill PNG>
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("sharp");
const DIR = "design-assets/figma/contact";

const CROPS = {
  hero: {
    desktop: { left: 175, top: 69, width: 1958, height: 1334, out: 2880 },
    tablet: { left: 542, top: 179, width: 1044, height: 1351, out: 1536 },
    mobile: { left: 405, top: 93, width: 546, height: 1437, out: 1200 },
  },
  cta: {
    desktop: { left: 409, top: 303, width: 1784, height: 1094, out: 2880 },
    tablet: { left: 621, top: 0, width: 1695, height: 1397, out: 2560 },
    mobile: { left: 360, top: 0, width: 1017, height: 1397, out: 2048 },
  },
};

const [heroSource, ctaSource] = process.argv.slice(2);
if (!heroSource || !ctaSource) {
  console.error("Pass the hero's and the CTA's image fills.");
  process.exit(1);
}
mkdirSync(DIR, { recursive: true });
for (const [set, source] of [
  ["hero", heroSource],
  ["cta", ctaSource],
]) {
  for (const [name, { out, ...region }] of Object.entries(CROPS[set])) {
    const info = await sharp(source)
      .extract(region)
      .resize({ width: out, kernel: "lanczos3" })
      .sharpen({ sigma: 0.8, m1: 1, m2: 2 })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(`${DIR}/${set}-${name}.jpg`);
    console.log(
      `${set}-${name}.jpg ${info.width} x ${info.height} (from ${region.width} x ${region.height}, ${(out / region.width).toFixed(2)}x)`,
    );
  }
}
