// Builds the landing story view's layered wavy edges for tablet and mobile
// (design-assets/figma/landing-2026/stories/edge-pair-{photo,band}-
// {tablet,mobile}.svg), from Figma's own shapes in the story views 279:519
// (768 x 1024) and 296:1307 (360 x 808).
//
// Each frame draws the same two blobs over the photo, at the same scale and
// x in every frame, only lower or higher: the colour (the bigger blob), whose
// top edge the photo shows above, and the lighter band (the smaller blob,
// drawn over it), whose top edge runs below that one. Here both are placed
// exactly as in the frame and cropped to the band of the frame their edges
// cross (its whole width; a unit of margin above and below), so each mask
// is Figma's pair as drawn at that frame's width. The photo mask is white
// above the colour's edge; the band mask is white inside the band's blob.
// The frame's height in units is printed, for `--stories-pair-height`.
//
// Desktop keeps its own pair (edge-pair-photo.svg / edge-pair-band.svg, from
// the hero wave; scripts/stories-assets.mjs).
//
//   node scripts/story-view-edges.mjs
import { writeFileSync } from "node:fs";

const DIR = "design-assets/figma/landing-2026/stories";

// Figma's vector paths (the same in every story view frame).
const COLOUR =
  "M 2748.5205927689376 315.29082387047174 C 3157.688483382019 591.6985001058426 3237.8002927832626 1074.6403952644753 3035.653814393952 1479.5833241409946 C 2895.743752638399 1757.1284755511567 2603.7373483329407 1983.8118429378246 2230.3188485303936 2081.1476392403983 C 2041.1721317118902 2130.384278853315 1855.4377941922053 2185.7955335359734 1708.2153471819006 2291.0936948044287 C 1561.4804028532049 2396.0668620588767 1399.795081846677 2463.5036003704377 1236.322917375925 2488.040671673394 C 627.6085161846327 2576.9266158633095 70.0808049966923 2048.648082870299 5.569426213808674 1393.947002403944 C -40.579769979137005 904.8305386663808 202.84060174781865 447.400956426421 632.8081108741916 210.64259639075158 C 1210.3230842955468 -104.43939075689337 2183.03056151843 -63.16474030913622 2748.683248632189 315.12866392184753 L 2748.5205927689376 315.29082387047174 Z";
const BAND =
  "M 2443.376403444682 280.286854738296 C 2807.1179637595205 526.007415985461 2878.3356600151847 955.3325170260634 2698.6317361532597 1315.3181914900351 C 2574.2546642123093 1562.0499440404271 2314.6671756514525 1763.5666494311201 1982.7060641256057 1850.0961077394402 C 1814.5586520671882 1893.8664359893257 1649.4447726955084 1943.125866065494 1518.567145644524 2036.7336979375248 C 1388.122898118508 2130.0526170246017 1244.3880834076103 2190.0024469724663 1099.064802825793 2211.815382901171 C 557.93063478618 2290.833101912461 62.30034648960748 1821.204691479551 4.951101558907033 1239.189317911096 C -36.07455322877828 804.3751563735559 180.3209847781576 397.7299603720286 562.5529639786077 187.25680021860435 C 1075.951503689803 -92.84440310276673 1940.6677818044432 -56.15211433772123 2443.521001050826 280.1426979835689 L 2443.376403444682 280.286854738296 Z";

// Each blob's transform in its frame, [[a, c, e], [b, d, f]] (Figma's
// absoluteTransform less the frame's position).
const FRAMES = {
  tablet: {
    width: 768,
    colour: [
      [-0.9355049729347229, 0.35331371426582336, 1748.5],
      [-0.35331371426582336, -0.9355049729347229, 3087.228515625],
    ],
    band: [
      [-0.9101993441581726, 0.4141705632209778, 1531.404296875],
      [-0.4141705632209778, -0.9101993441581726, 2952.7890625],
    ],
  },
  mobile: {
    width: 360,
    colour: [
      [-0.9355049729347229, 0.35331371426582336, 1748.5],
      [-0.35331371426582336, -0.9355049729347229, 3014.373046875],
    ],
    band: [
      [-0.9101993441581726, 0.4141705632209778, 1531.404296875],
      [-0.4141705632209778, -0.9101993441581726, 2843.1171875],
    ],
  },
};

const numbers = (text) =>
  (text.match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number);

/** The blob's highest point in each column 0..width, placed by `m`. */
function topEdge(d, m, width) {
  const place = ([x, y]) => [
    m[0][0] * x + m[0][1] * y + m[0][2],
    m[1][0] * x + m[1][1] * y + m[1][2],
  ];
  const columns = new Array(width + 1).fill(Infinity);
  const mark = ([x, y]) => {
    const i = Math.round(x);
    if (i >= 0 && i <= width) columns[i] = Math.min(columns[i], y);
  };
  let current = [0, 0];
  for (const command of d.match(/[MCLZ][^MCLZ]*/g)) {
    const n = numbers(command.slice(1));
    if (command[0] === "M") current = [n[0], n[1]];
    if (command[0] === "L") current = [n[0], n[1]];
    if (command[0] === "C") {
      const [x1, y1, x2, y2, x, y] = n;
      for (let i = 0; i <= 4000; i++) {
        const t = i / 4000;
        const u = 1 - t;
        mark(
          place([
            u * u * u * current[0] +
              3 * u * u * t * x1 +
              3 * u * t * t * x2 +
              t * t * t * x,
            u * u * u * current[1] +
              3 * u * u * t * y1 +
              3 * u * t * t * y2 +
              t * t * t * y,
          ]),
        );
      }
      current = [x, y];
    }
  }
  if (columns.includes(Infinity)) throw new Error("edge leaves the frame");
  return columns;
}

const matrix = (m) =>
  `matrix(${m[0][0]} ${m[1][0]} ${m[0][1]} ${m[1][1]} ${m[0][2]} ${m[1][2]})`;

for (const [name, frame] of Object.entries(FRAMES)) {
  const colourEdge = topEdge(COLOUR, frame.colour, frame.width);
  const bandEdge = topEdge(BAND, frame.band, frame.width);
  const top = Math.floor(Math.min(...colourEdge)) - 1;
  const height = Math.ceil(Math.max(...bandEdge)) + 1 - top;
  const view = `viewBox="0 ${top} ${frame.width} ${height}" preserveAspectRatio="none"`;
  const rect = `x="0" y="${top}" width="${frame.width}" height="${height}"`;
  writeFileSync(
    `${DIR}/edge-pair-photo-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" ${view}><defs><mask id="m" maskUnits="userSpaceOnUse" ${rect}><rect ${rect} fill="#fff"/><path fill="#000" transform="${matrix(frame.colour)}" d="${COLOUR}"/></mask></defs><rect ${rect} fill="#fff" mask="url(#m)"/></svg>\n`,
  );
  writeFileSync(
    `${DIR}/edge-pair-band-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" ${view}><path fill="#fff" transform="${matrix(frame.band)}" d="${BAND}"/></svg>\n`,
  );
  console.log(
    `edge-pair-{photo,band}-${name}.svg: ${frame.width} x ${height} units, y ${top}-${top + height} (colour edge ${Math.round(Math.min(...colourEdge))}-${Math.round(Math.max(...colourEdge))}, band edge ${Math.round(Math.min(...bandEdge))}-${Math.round(Math.max(...bandEdge))})`,
  );
}
