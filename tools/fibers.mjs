/*
  fibers.mjs — the voice, drawn the way the app draws it.

  The school's app opens on a field of fine threads that lean out, cross and thin away towards the
  middle of the screen: волокна. They are the brand's picture of a voice, and the app gives them
  one rule — they move only while someone sings. A web page has no sound, so here they stand
  still. That is the only thing changed. The curves are the app's own, read off the design file
  "Voice Family - Вариант 4 Волокна" and kept in its 390x844 screen: each thread starts above the
  top edge, swings right through the first third, leans back left through the last, and leaves
  below the band.

  The file it writes is a background layer, which the kit says must be a picture (SR-6), so the
  field ships as an .svg the pages load with <picture>. Two things follow from that:

  * It carries no ground. The fade at the foot of the band and the dimming on the side the words
    sit on are **masks**, not a wash of the page colour, so one file works on the dark ground and
    on the surface band alike and nothing has to match a hex.
  * It carries the brand's coral ramp as five hex values in its own <style>, since a file loaded
    through <img> cannot read the page's tokens. They are the tokens: #63281A #A93A22 #C9442A
    #E8573A (--accent) #F0603F.

  Two densities, because the drawing stretches but a thread must stay a thread: the wide file for
  tablets and desktops, the narrow one for a phone, where the same count would close into a wash.

      node tools/fibers.mjs --n 180 --seed voice --px 1440 --out fibers.svg
      node tools/fibers.mjs --n 90  --seed voice-narrow --px 640 --dim .8 --out fibers-narrow.svg

  The same --seed always prints the same field, so a page's ground never changes under its feet.
*/

import { writeFileSync } from 'node:fs';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

/* mulberry32, seeded from the string */
function rng(seedText) {
  let h = 2166136261;
  for (const ch of String(seedText)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  let a = h >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const N = Number(arg('n', 180));
const OUT = arg('out', 'fibers.svg');
const r = rng(arg('seed', 'voice'));
const between = (lo, hi) => lo + r() * (hi - lo);
const pick = (pairs) => {
  let x = r() * pairs.reduce((s, p) => s + p[1], 0);
  for (const [v, w] of pairs) { if ((x -= w) <= 0) return v; }
  return pairs[pairs.length - 1][0];
};
const n1 = (v) => (Math.round(v * 10) / 10).toString();

/* the app's own screen, and the band the field fills inside it */
const W = 390, H = 844, BAND = 520, FROM = -61, TO = 442;
const step = (TO - FROM) / N;

const paths = [];
for (let i = 0; i < N; i++) {
  const x0 = FROM + (i + between(-0.42, 0.42)) * step;
  const c1x = x0 + between(30, 80),  c1y = between(135, 235);
  const c2x = x0 - between(30, 120), c2y = between(320, 440);
  const x1 = x0 + between(-15, 65);
  const cls = [
    pick([['f0', 18], ['f1', 25], ['f2', 20], ['f3', 25], ['f4', 12]]),   // the coral ramp
    pick([['a0', 34], ['a1', 36], ['a2', 30]]),                            // how strongly it carries
    pick([['w0', 38], ['w1', 36], ['w2', 26]]),                            // how thick it is drawn
  ].join(' ');
  paths.push(`<path class="${cls}" d="M${n1(x0)},-10C${n1(c1x)},${n1(c1y)} ${n1(c2x)},${n1(c2y)} ${n1(x1)},${BAND + 10}"/>`);
}

/* The file states a size in pixels as well as its viewBox: an .svg with none is 300x150 to a
   browser, and the page would then be showing a 300px picture in a 1440px box, which is an
   upscale to every checker that measures it (perf.md). The drawing does not change. */
const PX_W = Number(arg('px', 1440)), PX_H = Math.round(PX_W * H / W);
/* How far the field stands back on the side the words are on. A wide hero sets its words in the
   left five columns and the field has the rest of the page to be seen in, so it gives that side
   up (.26). A phone has no other side — the words run the whole width — so there the field keeps
   almost all of its strength and the fade down the band is what holds the text off it. */
const DIM = arg('dim', '.26');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${PX_W}" height="${PX_H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="presentation">
<style>
  path { fill: none; vector-effect: non-scaling-stroke; }
  .f0 { stroke: #63281A } .f1 { stroke: #A93A22 } .f2 { stroke: #C9442A } .f3 { stroke: #E8573A } .f4 { stroke: #F0603F }
  .a0 { stroke-opacity: .30 } .a1 { stroke-opacity: .46 } .a2 { stroke-opacity: .62 }
  .w0 { stroke-width: .7 } .w1 { stroke-width: 1 } .w2 { stroke-width: 1.3 }
</style>
<defs>
<linearGradient id="down" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff" stop-opacity=".92"/>
  <stop offset="${(BAND * 0.52 / H).toFixed(3)}" stop-color="#fff" stop-opacity=".54"/>
  <stop offset="${(BAND / H).toFixed(3)}" stop-color="#fff" stop-opacity="0"/>
</linearGradient>
<linearGradient id="across" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#fff" stop-opacity="${DIM}"/>
  <stop offset=".62" stop-color="#fff" stop-opacity="1"/>
</linearGradient>
<mask id="m-down"><rect width="${W}" height="${H}" fill="url(#down)"/></mask>
<mask id="m-across"><rect width="${W}" height="${H}" fill="url(#across)"/></mask>
</defs>
<g mask="url(#m-down)"><g mask="url(#m-across)">${paths.join('')}</g></g>
</svg>
`;

writeFileSync(OUT, svg);
process.stderr.write(`${OUT}: ${N} threads, ${svg.length} bytes\n`);
