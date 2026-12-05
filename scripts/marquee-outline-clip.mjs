// Builds the outlined lettering rows without an SVG mask: the landing "show
// you" section's (Warm Snow) and the Support legacy section's (Obsidian).
//
// Each source draws its outside-only outline as a 3-unit stroke of the
// glyphs under a <mask> that hides the glyphs' insides. WebKit renders a mask
// in an SVG image through an offscreen buffer that does not follow the device
// scale on a composited layer, so on iPhone (DPR 3) the outlined row came out
// soft while the solid rows (plain paths) stayed sharp. This writes the same
// picture with a clip path instead: one path, the tile's box with every glyph
// cut out of it (even-odd, so a letter's counter is outside the glyph and
// keeps its inner edge), which is kept as vector geometry. Same glyphs,
// stroke colour and width, box and view box.
//
// It also sets preserveAspectRatio="none", as Figma's solid rows have. The
// sources leave the default (xMidYMid meet), and WebKit then draws the
// picture narrower than its box at phone sizes: every tile ended about 27px
// early, so the gap where the row repeats ("TARBIYYAH." to "BROTHERHOOD")
// came out about three times the others on iPhone. The box
// already has the view box's proportions, so elsewhere nothing moves.
//
//   node scripts/marquee-outline-clip.mjs
import { readFileSync, writeFileSync } from "node:fs";

const ROWS = [
  [
    "design-assets/figma/landing-2026/show-you/marquee-row-outline.svg",
    "design-assets/figma/landing-2026/show-you/marquee-row-outline-clip.svg",
  ],
  [
    "design-assets/figma/support/legacy/marquee-row-outline-obsidian.svg",
    "design-assets/figma/support/legacy/marquee-row-outline-obsidian-clip.svg",
  ],
];

for (const [from, to] of ROWS) {
  const source = readFileSync(from, "utf8");

  const glyphs = source.match(/<g id="glyphs">([\s\S]*?)<\/g>/)?.[1];
  const box = source.match(
    /<mask id="outside"[^>]*>\s*<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/,
  );
  const stroke = source.match(
    /<use href="#glyphs" stroke="([^"]+)" stroke-width="([^"]+)" mask="url\(#outside\)"\/>/,
  );
  if (!glyphs || !box || !stroke)
    throw new Error(`${from}: unexpected structure`);

  const paths = [...glyphs.matchAll(/<path d="([^"]+)"\/>/g)].map((m) => m[1]);
  if (paths.length === 0) throw new Error(`${from}: no glyph paths found`);

  const [, x, y, width, height] = box.map(Number);
  const outside = `M${x} ${y}h${width}v${height}h${-width}Z${paths.join("")}`;

  const open = source
    .match(/<svg[^>]*>/)?.[0]
    .replace("<svg ", '<svg preserveAspectRatio="none" ');
  const clip = `${open}<defs><g id="glyphs">${glyphs}</g><clipPath id="outside" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="${outside}"/></clipPath></defs><use href="#glyphs" stroke="${stroke[1]}" stroke-width="${stroke[2]}" clip-path="url(#outside)"/></svg>\n`;

  writeFileSync(to, clip);
  console.log(`${to} written (${paths.length} glyphs, stroke ${stroke[1]})`);
}
