// 8-bit logo candidates (OQ-29), drawn on a pixel grid. Letters map to scheme colours, so each
// icon follows the colour dropdown: a accent, b term, c try, k key, g gotcha, m muted, s surface.
export const ICON_COLOURS: Record<string, string> = {
  a: "var(--accent)", b: "var(--term)", c: "var(--try)", k: "var(--key)",
  g: "var(--gotcha)", m: "var(--muted)", s: "var(--surface)",
};

export const pixelIcons: Record<string, { name: string; idea: string; grid: string[] }> = {
  slope: {
    name: "Slope",
    idea: "Blocks tumbling down a hillside: the avalanche in motion.",
    grid: [
      "m...............",
      "mm..aa..........",
      "mmm.aa..........",
      "mmmm...bb.......",
      "mmmmm..bb.......",
      "mmmmmm..........",
      "mmmmmmm..cc.....",
      "mmmmmmmm.cc.....",
      "mmmmmmmmm.......",
      "mmmmmmmmmm..kk..",
      "mmmmmmmmmmm.kk..",
      "mmmmmmmmmmmm....",
      "mmmmmmmmmmmmm.gg",
      "mmmmmmmmmmmmmmgg",
      "mmmmmmmmmmmmmmmm",
      "mmmmmmmmmmmmmmmm",
    ],
  },
  peak: {
    name: "Peak",
    idea: "A snowy mountain shedding blocks: reads as 'avalanche' at a glance.",
    grid: [
      "................",
      "......m.........",
      ".....msm........",
      "....msssm.......",
      "...msmsmsm..aa..",
      "..mmmmmmmmm.aa..",
      ".mmmmmmmmmmm..bb",
      "mmmmmmmmmmmmm.bb",
      "mmmmmmmmmmmmmm..",
      "mmmmmmmmmmmmmmm.",
      "mmmmmmmmmmmmmmmm",
      "mmmmmmmmmmmmmmmm",
    ],
  },
  stack: {
    name: "Stack",
    idea: "A pyramid of boxes with one still falling: matches the live scene.",
    grid: [
      "..........k.....",
      ".........kkk....",
      "..........k.....",
      "................",
      "......aaaa......",
      "......aaaa......",
      "......aaaa......",
      "......aaaa......",
      "....bbbbcccc....",
      "....bbbbcccc....",
      "....bbbbcccc....",
      "....bbbbcccc....",
      "..ggggkkkkaaaa..",
      "..ggggkkkkaaaa..",
      "..ggggkkkkaaaa..",
      "..ggggkkkkaaaa..",
    ],
  },
};

/** The grid as SVG rects, one per run of same-coloured pixels on a row. */
export function iconSvg(id: string, size: number): string {
  const { grid } = pixelIcons[id];
  const w = grid[0].length, h = grid.length;
  let rects = "";
  grid.forEach((row, y) => {
    for (let x = 0; x < w; ) {
      const ch = row[x];
      let n = 1;
      while (x + n < w && row[x + n] === ch) n++;
      if (ch !== ".") rects += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${ICON_COLOURS[ch]}"/>`;
      x += n;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${w}" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true"><g transform="translate(0 ${w - h})">${rects}</g></svg>`;
}
