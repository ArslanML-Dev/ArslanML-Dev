/**
 * Draws the section headings for all five READMEs in Cormorant Garamond.
 * GitHub cannot load a font, so the letters are saved as outlines, once for its light theme and once for its dark one.
 * With the other repos cloned beside this one:
 *   npm i --no-save opentype.js wawoff2 @fontsource/cormorant-garamond
 *   node scripts/headings.mjs
 */
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import woff2 from "wawoff2";

const file = "node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2";
const font = opentype.parse(new Uint8Array(await woff2.decompress(fs.readFileSync(file))).buffer);
const WIDTH = 460, HEIGHT = 86, MID = WIDTH / 2;

/** One small mark per project, drawn around x = 0 and standing on y = 0. */
const MARKS = {
  // Rumi Darwaza's arch
  arch: (c) => `<path d="M-13 9V-3C-13-10-6-11 0-18C6-11 13-10 13-3V9M-7 9V-1C-7-5-3-6 0-10C3-6 7-5 7-1V9" fill="none" stroke="${c}" stroke-width="1.6"/>`,
  // scattered on one side, settled on the other
  grains: (c) => `<path d="M1-9A9 9 0 0 1 1 9Z" fill="${c}"/>${[[-4, -7, 1.5], [-4, 0, 1.6], [-4, 7, 1.5], [-9, -4, 1.3], [-9, 4, 1.3], [-14, 0, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("")}`,
  // the sun coming through haze
  sun: (c) => `<path d="M-10 0A10 10 0 0 1 10 0Z" fill="${c}"/><path d="M-9 4H9M-6 8H6" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`,
  // the eclipse from the portfolio
  eclipse: (c) => `<circle r="9" fill="none" stroke="${c}" stroke-width="1.2"/><path d="M0-9A9 9 0 0 0 0 9A10.5 9 0 0 1 0-9Z" fill="${c}" stroke="${c}" stroke-width="1.4"/>`,
};

const SETS = [
  { out: "assets/headings", mark: "eclipse", light: ["#2b2118", "#a86a2c"], dark: ["#f1e3cc", "#d9a46a"],
    titles: { built: "Things I've built", contests: "Contests", tools: "Tools", "outside-code": "Outside code" } },
  { out: "../yatra-ai/docs/assets/headings", mark: "arch", light: ["#3a1f2b", "#a3202f"], dark: ["#f3dfb4", "#e07a5f"],
    titles: { "one-sentence": "One sentence in, a trip out", "around-the-city": "Around the city", "who-decides": "Who decides what", tested: "Tested on 20 requests", "did-not-work": "What didn't work", "run-it": "Run it", limits: "What it can't do" } },
  { out: "../mindstage/docs/assets/headings", mark: "grains", light: ["#1f1628", "#c4145c"], dark: ["#f5f1f8", "#ff7aac"],
    titles: { board: "On the board", "after-class": "After class", trust: "Checked before class", "did-not-work": "What didn't work", "run-it": "Run it", limits: "What it can't do" } },
  { out: "../biomantra/docs/assets/headings", mark: "sun", light: ["#22301f", "#b27a00"], dark: ["#edf0dc", "#f4c542"],
    titles: { today: "The air, on a real place", points: "How a photo earns points", forecast: "How good is the forecast", "did-not-work": "What didn't work", "run-it": "Run it", limits: "What it can't do" } },
  { out: "../arslan-portfolio/docs/assets/headings", mark: "eclipse", light: ["#2b2118", "#a86a2c"], dark: ["#f1e3cc", "#d9a46a"],
    titles: { "try-this": "Try this", "one-clock": "One clock", files: "Files" } },
];

for (const set of SETS) {
  fs.rmSync(set.out, { recursive: true, force: true });
  fs.mkdirSync(set.out, { recursive: true });
  for (const [slug, title] of Object.entries(set.titles)) {
    const box = font.getPath(title, 0, 0, 42).getBoundingBox();
    const letters = font.getPath(title, MID - (box.x1 + box.x2) / 2, 38, 42).toPathData(1);
    for (const theme of ["light", "dark"]) {
      const [ink, accent] = set[theme];
      fs.writeFileSync(path.join(set.out, `${slug}-${theme}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${title}">
<defs><linearGradient id="a"><stop stop-color="${accent}" stop-opacity="0"/><stop offset="1" stop-color="${accent}"/></linearGradient><linearGradient id="b"><stop stop-color="${accent}"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></linearGradient></defs>
<path d="${letters}" fill="${ink}"/>
<path d="M${MID - 150} 70h124v1h-124z" fill="url(#a)"/><path d="M${MID + 26} 70h124v1h-124z" fill="url(#b)"/>
<g transform="translate(${MID} 71)">${MARKS[set.mark](accent)}</g>
</svg>
`);
    }
  }
}
