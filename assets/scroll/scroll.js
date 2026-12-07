/*
  scroll.js - smooth scrolling (Lenis) and scroll animation (GSAP + ScrollTrigger) for every page.

    <link rel="stylesheet" href="assets/scroll/scroll.css">
    <script type="module" src="assets/scroll/scroll.js"></script>      last, after layout.js

  - Lenis runs with a mouse or a trackpad only. A phone already scrolls smoothly by itself, so it
    never downloads Lenis.
  - GSAP moves the photographs a little slower than the page: the hero's picture as it leaves the
    screen, and any .frame--photo further down. A frame with a data-moment keeps its own movement.
  - Under prefers-reduced-motion, or <html data-motion="off">, nothing here loads at all. If a file
    does not arrive, the page stays as it was: it scrolls natively and the pictures stand still.

  The picture is moved with the CSS `translate` property, not with GSAP's own x / y: those write
  `transform` and reset `scale`, which the hero's entrance (motion.css) is animating.

  vendor/: gsap.min.js and ScrollTrigger.min.js 3.15.1 (gsap.com/standard-license), lenis.min.js
  1.3.30 (MIT, bundled from packages/core/src/lenis.ts of its own repository, commit 7a8fa4f).
*/
const html = document.documentElement;
const is = q => matchMedia(q).matches;
const vendor = file => new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = new URL(`vendor/${file}`, import.meta.url).href;
  s.onload = ok;
  s.onerror = () => no(new Error(`scroll.js: ${file} did not load`));
  document.head.append(s);
});

const DRIFT = 0.09;   // how far a picture travels inside its frame, as a share of the frame's height
const SINK = 0.16;    // how much slower than the page the hero's picture leaves the screen

async function start() {
  const mouse = is('(hover: hover) and (pointer: fine)');
  await Promise.all([
    vendor('gsap.min.js').then(() => vendor('ScrollTrigger.min.js')),
    mouse ? vendor('lenis.min.js') : null,
  ]);
  const { gsap, ScrollTrigger, Lenis } = window;
  gsap.registerPlugin(ScrollTrigger);

  if (mouse) {
    // one driver: GSAP's ticker moves Lenis, so the page and the pictures share a frame
    const lenis = window.lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.12, stopInertiaOnNavigate: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const drift = (img, box, from, to, trigger) => {
    const at = { p: from };
    let h = box.offsetHeight;
    gsap.fromTo(at, { p: from }, {
      p: to, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: box, scrub: true, invalidateOnRefresh: true, onRefresh: () => { h = box.offsetHeight; }, ...trigger },
      onUpdate: () => { img.style.translate = `0 ${(at.p * h).toFixed(1)}px`; },
    });
  };

  // the hero: starts only when the picture's top edge has reached the top of the screen, so the
  // strip it uncovers is always above the screen
  document.querySelectorAll('.hero .hero__media > img, .hero > img.hero__bg').forEach(img => {
    const box = img.matches('.hero__bg') ? img.closest('.hero') : img.parentElement;
    // on a phone the full-bleed picture becomes a band above the words: it would slide under them
    if (img.offsetHeight < box.offsetHeight * 0.9) return;
    box.classList.add('sc-clip');
    drift(img, box, 0, SINK, { start: 'top top', end: 'bottom top' });
  });

  document.querySelectorAll('main .frame--photo:not([data-moment]) > .frame__img').forEach(img => {
    img.classList.add('sc-drift');
    drift(img, img.parentElement, -DRIFT, DRIFT, { start: 'top bottom', end: 'bottom top' });
  });
}

if (!is('(prefers-reduced-motion: reduce)') && html.dataset.motion !== 'off') {
  start().catch(e => console.warn(e.message));
}
