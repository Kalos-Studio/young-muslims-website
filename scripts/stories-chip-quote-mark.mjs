// Builds the Stories gallery chip's quote mark
// (design-assets/figma/stories/story-page/quote-mark-solid.svg): the story
// pages' pull-quote mark (quote-mark.svg, Figma's export, drawn white at 6%)
// at full opacity, so it can serve as a CSS mask that the chip tints to its
// text colour. Same path, same box.
//
//   node scripts/stories-chip-quote-mark.mjs
import { readFileSync, writeFileSync } from "node:fs";

const DIR = "design-assets/figma/stories/story-page";
const source = readFileSync(`${DIR}/quote-mark.svg`, "utf8");
const solid = source.replace(/\s+opacity="[^"]*"/g, "");
if (solid === source) throw new Error("no opacity found to remove");
writeFileSync(`${DIR}/quote-mark-solid.svg`, solid);
console.log("quote-mark-solid.svg written");
