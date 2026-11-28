# DESIGN.md — the instrument layer

Art director's hand-over. The file I own beside this one is `instrument.css`; the pages are not
mine. Everything here is written so three developers can mount the same look without talking to
each other, and so the Lead and QA can tell when something has drifted off it.

## The direction, in one paragraph

All three of the owner's references are the same move: a **dark room, one warm colour carrying all
the light, and a precise technical layer drawn over something organic.** Voice Family already had
the first two — `#221714` ground, `#E8573A` coral. What it was missing was the instrument. So that
is all this layer is: hairlines, corner crops, a tick rule and small tracked labels, laid over
photographs of real rooms and over one waveform. It is quiet on purpose. The pictures are the loud
thing; the measuring around them is exact and almost grey. That contrast is the whole taste, and
the fastest way to lose it is to make the instrument decorative — more crops, more coral, a ruler
on everything. Four marks on a page is a lot.

The reason the school gets to wear it honestly: this school records every lesson, writes it out,
checks each quote against the audio word for word and cuts it into fragments. A tick rule is what a
timeline over a recording looks like. It is not an ornament we borrowed; it is the mechanism.

## Load it

In every page's `<head>`, after the kit's stylesheets and **before** the page's own `<style>`:

```html
<link rel="stylesheet" href="assets/icons/icon.css">
<link rel="stylesheet" href="instrument.css">
<style>
:root { /* the brand block, copied from index.html exactly */ }
</style>
```

It adds no colour and no font. Every value resolves to a token already on `:root` — `--bg`,
`--surface`, `--accent`, `--ink`, `--muted`, `--line`, `--line-strong`, the 4/8 spacing scale, the
type scale, and `--font-mono` (the kit's own system mono stack, so no third webfont loads). Because
those are read at use time, the whole layer inverts by itself inside `.ground-inverse` — put an
`.inst` on the light band and its hairlines come out dark without one extra line of CSS.

## Rules that hold on every page

1. **The tick rule carries no numbers.** Unicorn Studio numbers its ruler 100…1100. We do not: the
   voice card forbids *a number nobody measured*, and a scale on our page would be claiming a
   measurement. The ticks are a pitch, not a reading.
2. **No caption under any picture.** No `<figcaption>` anywhere. An `.inst__label` above a frame is
   not a caption — it names what you are looking at in two or three words and never describes it.
3. **A label is at most 24 characters,** sentence meaning but set in capitals, and it never repeats
   the h2 it sits under. Good: `The studio`, `What comes back`, `The week after`, `Level`. Bad:
   `Lesson 04`, `12 students`, `Est. 2019` — all three invent a fact.
4. **Four marks a page.** At most one `.inst__head`, one `.facts` or one `.cardrow`, and one or two
   `.inst` frames per page. If a page wants a fifth, something else comes off.
5. **Nothing here moves.** No hover, no transition, no keyframes, no `position: fixed`. The page's
   movement is the kit's hero entrance (`data-enter`), the one dealt moment, and the kit's own hover
   layer. Do not put a `data-moment` on an `.inst`, a `.facts` or a `.cardrow` — the checker reads
   motion on a hairline as a reveal and fails it.
6. **No radius on the layer.** Frames, rules and divisions are square. The photograph inside an
   `.inst` keeps its own `--r-lg`; the padding is what makes that read.
7. **Hairlines live in the gutter.** A `.cardrow` divider is positioned into the middle of the grid
   gutter so the words still start exactly on their column. Never add padding to move text off a
   divider — that is how a page goes off grid.

---

## `.inst`

**What it is.** A hairline box with a short L mark cropped into each of the four corners — the frame
in `var(--line)`, the crops in the coral at 60%. Eight background gradients on one `::after`, so a
frame costs no extra DOM and nothing to paint.

**Use it** around *one* thing: a `.frame--photo`, a panel, a `.facts` row, a `.cardrow`, or the
`.wave`. Its padding (`--inst-pad`, 12px, 16px from 1024) is what holds the hairline off the
picture, which is the move the references actually make — the instrument sits beside the art, not on
it.

**Do not** wrap a whole `<section>`, a `.wrap`, a grid of several frames, or a button in it. Do not
nest one `.inst` in another. Do not put it round a form: a hairline box round fields reads as a
second input border. Do not use it more than twice on a page.

`.inst--bare` is the crops with no frame and no padding — for a photograph that runs to the column
edge, where a box would fight the picture's own edge.

```html
<div class="inst">
  <div class="frame frame--photo frame--square">
    <img class="frame__img" src="assets/img/..." alt="A score open on a music stand under a lamp"
         width="1280" height="1600" loading="lazy" decoding="async"
         data-source="stand-in" data-subject="a score on a stand">
  </div>
</div>
```

---

## `.inst__head`, `.inst__label`, `.inst__rule`

**What they are.** The line that names what you are looking at: a tracked label on the left, and the
tick rule running out to the right edge. The rule is a hairline in `--line-strong` with a tick every
8px (10px from 1024) and a longer coral tick every fifth — three gradients, no element per tick.

**Use `.inst__head`** directly above an `.inst`, a `.facts` row, a `.cardrow` or a week grid, inside
the same `.wrap`. One per page. The label is `--t-label` (13px — the kit's floor, and it is kept),
weight 500, the system mono, `letter-spacing: .16em`, uppercase, in `--muted`: 8.4:1 on the brand
ground, so it reads as a label and still passes.

**Use `.inst__label` on its own** at a frame's top-left, when the page wants the name without the
ruler.

**Do not** put the label *on* the ticks. Text over a repeating gradient cannot be read for contrast
from the computed style, so the checker falls back to reading pixels and will call it
`busy-ground`. The flex row exists exactly so that never happens. **Do not** put a number, a date, a
price or a count in a label (rule 3). **Do not** use `.inst__rule` as a section divider — the kit's
sections already close on their own rhythm, and a ruler between every section is wallpaper.

```html
<div class="inst__head">
  <p class="inst__label">What comes back</p>
  <span class="inst__rule" aria-hidden="true"></span>
</div>
```

---

## `.facts`

**What it is.** The fact row from Questrade: four short facts across the full width, each a strong
first line and a muted note under it, each opening with its own hairline and a coral tick dropped
from it. Four up at 1440 and 1024, two from 560, one under that.

The hairline is **per fact**, not one rule across the container. One rule across the top looks right
at 1440 and leaves a line dangling over nothing as soon as the row goes two-up; four short rules
read as the measure and work at every width. That was the one place I went against the brief's
wording on purpose.

**Use it** once, at the foot of a hero or immediately under it, with the facts that are genuinely
true of the method. These four are the ones `BRIEF.md` lists, and they are the only four I would
ship: *in the studio or over video · every lesson recorded · never more than 6 exercises a day ·
nothing published until your teacher has read it*.

**Do not** put a number in it that nobody measured — no student count, no years, no price, no
rating. **Do not** give it more than four items (five goes two-and-three and the row stops reading
as a row) or fewer than three. **Do not** let a note run past **11 words**: at 12 words and 14px the
checker reads it as running text and asks for 16px and 7:1. Keep them short; they are notes.
**Do not** use `.facts` and `.cardrow` in the same section.

```html
<ul class="facts">
  <li>
    <p class="facts__fact">In the studio or over video</p>
    <p class="facts__note">Whichever suits the week.</p>
  </li>
  <li>
    <p class="facts__fact">Every lesson is recorded</p>
    <p class="facts__note">Written out, and cut into fragments.</p>
  </li>
  <li>
    <p class="facts__fact">Never more than 6 exercises a day</p>
    <p class="facts__note">A practice day has a hard cap.</p>
  </li>
  <li>
    <p class="facts__fact">Nothing is published unread</p>
    <p class="facts__note">Your teacher reads it through first.</p>
  </li>
</ul>
```

---

## `.cardrow`

**What it is.** The Unicorn Studio feature row: three or four flat cards divided by hairlines, each
a bold micro-title and two lines under it. No box, no fill, no shadow, no radius. At 1024 the
divider is a 1px line standing in the middle of the gutter; below that the row stacks and each item
opens with a hairline instead. Set the count with `style="--inst-cols: 3"` — the default is 4.

**Use it** for a set of equal, short, parallel ideas inside a section: the three practice goals,
the steps of a path, what a room of people gets. It is the cheapest honest way to put four ideas on
one screen without inventing four pictures.

**Do not** treat these as kit cards. They carry no `.card` class on purpose, and a `.card`, a
`.panel`, a photograph, a button or a price inside one breaks that: it becomes a third card style on
a page that already has one (`card-family`), or a box in a box (`nesting`). **Do not** make the
titles into links — there is nowhere for them to go, and a title that looks clickable and is not is
a `fake-button`. **Do not** run past two short lines under a title; at three the row stops being
scannable and the columns go ragged.

```html
<ul class="cardrow" style="--inst-cols: 3">
  <li>
    <h3 class="cardrow__title">Warm-up</h3>
    <p>Opening the voice before anything harder is asked of it.</p>
  </li>
  <li>
    <h3 class="cardrow__title">Tension</h3>
    <p>Letting go of the hold your teacher heard, one place at a time.</p>
  </li>
  <li>
    <h3 class="cardrow__title">Challenge</h3>
    <p>One phrase that was out of reach in the lesson, worked at through the week.</p>
  </li>
</ul>
```

---

## `.wave`

**What it is.** The one generative shape on the site: the level of a single spoken phrase, 112 coral
bars on the dark ground, drawn loud at the start, a breath in the middle, then a long tail. The kit
gives shader fields and scenes to tech pages and photographs to a school, and a glowing gradient
would be a picture of nothing. A waveform is not nothing: this school records every lesson, and
this is what one of those recordings looks like.

**Use it** inside an `.inst`, once on the site (see the next section for where), with an
`.inst__head` above it. It stretches to its box on purpose (`preserveAspectRatio="none"`), so the
whole phrase stays visible at 320 and at 1440 alike; height is `clamp(72px, 9vw, 132px)`.

**Do not** animate it, scrub it, or wire it to a player: a bar that moves is a loop the checker
reads as motion with no purpose, and a play button we cannot honour is a lie about the page. **Do
not** put it on a light ground — coral bars on `--inv-bg` lose the dark-room character the whole
direction rests on. **Do not** redraw the envelope to look prettier: loud start, dip, long tail is
the shape of someone speaking, and a symmetrical blob is the shape of a logo. **Do not** add a
caption, a scale, a time or a duration under it.

Ready to paste, inside the section's `.wrap`:

```html
<div class="inst__head">
  <p class="inst__label">Level</p>
  <span class="inst__rule" aria-hidden="true"></span>
</div>
<div class="inst inst--wave">
  <svg class="wave" viewBox="0 0 1114 120" preserveAspectRatio="none" role="img" aria-label="The level of one spoken phrase: a loud start, a breath and a long tail.">
    <g fill="currentColor">
      <rect x="0" y="42.3" width="4" height="35.4"/><rect x="10" y="31.3" width="4" height="57.4"/>
      <rect x="20" y="35.0" width="4" height="50.1"/><rect x="30" y="21.6" width="4" height="76.9"/>
      <rect x="40" y="19.4" width="4" height="81.1"/><rect x="50" y="10.0" width="4" height="100.1"/>
      <rect x="60" y="5.0" width="4" height="110.0"/><rect x="70" y="24.2" width="4" height="71.7"/>
      <rect x="80" y="11.2" width="4" height="97.6"/><rect x="90" y="9.0" width="4" height="102.1"/>
      <rect x="100" y="23.1" width="4" height="73.7"/><rect x="110" y="5.0" width="4" height="110.0"/>
      <rect x="120" y="6.4" width="4" height="107.2"/><rect x="130" y="13.8" width="4" height="92.5"/>
      <rect x="140" y="17.7" width="4" height="84.6"/><rect x="150" y="20.6" width="4" height="78.8"/>
      <rect x="160" y="5.0" width="4" height="110.0"/><rect x="170" y="10.5" width="4" height="99.1"/>
      <rect x="180" y="19.7" width="4" height="80.6"/><rect x="190" y="5.0" width="4" height="110.0"/>
      <rect x="200" y="18.2" width="4" height="83.6"/><rect x="210" y="20.3" width="4" height="79.4"/>
      <rect x="220" y="5.0" width="4" height="110.0"/><rect x="230" y="15.3" width="4" height="89.4"/>
      <rect x="240" y="11.4" width="4" height="97.3"/><rect x="250" y="16.2" width="4" height="87.6"/>
      <rect x="260" y="12.5" width="4" height="95.1"/><rect x="270" y="5.0" width="4" height="110.0"/>
      <rect x="280" y="24.8" width="4" height="70.3"/><rect x="290" y="44.1" width="4" height="31.7"/>
      <rect x="300" y="44.3" width="4" height="31.3"/><rect x="310" y="48.2" width="4" height="23.6"/>
      <rect x="320" y="44.5" width="4" height="31.1"/><rect x="330" y="48.5" width="4" height="23.0"/>
      <rect x="340" y="50.4" width="4" height="19.2"/><rect x="350" y="49.3" width="4" height="21.5"/>
      <rect x="360" y="52.6" width="4" height="14.9"/><rect x="370" y="51.0" width="4" height="18.1"/>
      <rect x="380" y="52.4" width="4" height="15.2"/><rect x="390" y="36.1" width="4" height="47.8"/>
      <rect x="400" y="19.1" width="4" height="81.8"/><rect x="410" y="24.7" width="4" height="70.6"/>
      <rect x="420" y="22.2" width="4" height="75.6"/><rect x="430" y="24.4" width="4" height="71.2"/>
      <rect x="440" y="27.5" width="4" height="65.0"/><rect x="450" y="17.9" width="4" height="84.2"/>
      <rect x="460" y="27.2" width="4" height="65.7"/><rect x="470" y="34.7" width="4" height="50.6"/>
      <rect x="480" y="11.2" width="4" height="97.6"/><rect x="490" y="20.2" width="4" height="79.5"/>
      <rect x="500" y="24.1" width="4" height="71.9"/><rect x="510" y="32.8" width="4" height="54.3"/>
      <rect x="520" y="31.2" width="4" height="57.6"/><rect x="530" y="9.4" width="4" height="101.2"/>
      <rect x="540" y="19.5" width="4" height="81.1"/><rect x="550" y="33.5" width="4" height="53.0"/>
      <rect x="560" y="20.6" width="4" height="78.8"/><rect x="570" y="30.2" width="4" height="59.5"/>
      <rect x="580" y="20.2" width="4" height="79.6"/><rect x="590" y="27.2" width="4" height="65.6"/>
      <rect x="600" y="24.6" width="4" height="70.8"/><rect x="610" y="13.5" width="4" height="92.9"/>
      <rect x="620" y="30.7" width="4" height="58.6"/><rect x="630" y="47.7" width="4" height="24.5"/>
      <rect x="640" y="44.2" width="4" height="31.6"/><rect x="650" y="48.2" width="4" height="23.6"/>
      <rect x="660" y="46.8" width="4" height="26.4"/><rect x="670" y="50.0" width="4" height="20.0"/>
      <rect x="680" y="52.3" width="4" height="15.4"/><rect x="690" y="49.1" width="4" height="21.8"/>
      <rect x="700" y="51.6" width="4" height="16.8"/><rect x="710" y="31.1" width="4" height="57.7"/>
      <rect x="720" y="33.1" width="4" height="53.8"/><rect x="730" y="42.9" width="4" height="34.2"/>
      <rect x="740" y="36.3" width="4" height="47.5"/><rect x="750" y="39.1" width="4" height="41.7"/>
      <rect x="760" y="41.0" width="4" height="38.0"/><rect x="770" y="38.7" width="4" height="42.5"/>
      <rect x="780" y="46.6" width="4" height="26.7"/><rect x="790" y="44.3" width="4" height="31.5"/>
      <rect x="800" y="43.9" width="4" height="32.1"/><rect x="810" y="47.5" width="4" height="25.0"/>
      <rect x="820" y="44.5" width="4" height="30.9"/><rect x="830" y="49.1" width="4" height="21.9"/>
      <rect x="840" y="49.6" width="4" height="20.8"/><rect x="850" y="47.6" width="4" height="24.7"/>
      <rect x="860" y="51.2" width="4" height="17.6"/><rect x="870" y="49.5" width="4" height="21.0"/>
      <rect x="880" y="51.2" width="4" height="17.7"/><rect x="890" y="53.1" width="4" height="13.8"/>
      <rect x="900" y="50.8" width="4" height="18.4"/><rect x="910" y="53.2" width="4" height="13.7"/>
      <rect x="920" y="53.1" width="4" height="13.9"/><rect x="930" y="53.1" width="4" height="13.8"/>
      <rect x="940" y="55.3" width="4" height="9.3"/><rect x="950" y="53.6" width="4" height="12.8"/>
      <rect x="960" y="54.5" width="4" height="11.1"/><rect x="970" y="55.3" width="4" height="9.4"/>
      <rect x="980" y="54.7" width="4" height="10.5"/><rect x="990" y="56.6" width="4" height="6.7"/>
      <rect x="1000" y="55.9" width="4" height="8.2"/><rect x="1010" y="55.6" width="4" height="8.8"/>
      <rect x="1020" y="56.7" width="4" height="6.7"/><rect x="1030" y="56.1" width="4" height="7.8"/>
      <rect x="1040" y="57.4" width="4" height="5.3"/><rect x="1050" y="57.5" width="4" height="5.0"/>
      <rect x="1060" y="56.6" width="4" height="6.9"/><rect x="1070" y="57.2" width="4" height="5.6"/>
      <rect x="1080" y="56.6" width="4" height="6.7"/><rect x="1090" y="57.2" width="4" height="5.7"/>
      <rect x="1100" y="57.9" width="4" height="4.2"/><rect x="1110" y="56.7" width="4" height="6.5"/>
    </g>
  </svg>
</div>
```

## `.fibers`

The field of threads the school's app opens on — волокна. It came in after the four pages were
built, from the owner's own design file (`Вариант 4 Волокна`), and it is the one part of this layer
that is not mine: the curves are the app's, read off that file and kept in its 390×844 screen.

In the app the field has one rule: **it moves only while someone is singing.** A web page has no
sound, so on the site it stands still. That is the only thing I changed, and it is the reason the
layer is still honest — a field that drifted on its own would be saying the voice is sounding when
nothing is.

### What it is made of

`tools/fibers.mjs` writes it. Each thread is one cubic: it starts above the top edge, swings right
through the first third, leans back left through the last, and leaves below the band. Colour
(`f0`–`f4`), strength (`a0`–`a2`) and weight (`w0`–`w2`) are classes inside the file. The same
`--seed` always prints the same field, so nothing shifts under a page's feet between builds.

```bash
node tools/fibers.mjs --n 180 --seed voice        --px 1440          --out fibers.svg
node tools/fibers.mjs --n 90  --seed voice-narrow --px 640  --dim .8 --out fibers-narrow.svg
```

**Two files, not one.** The drawing stretches to its box (`preserveAspectRatio="none"`, with
`vector-effect: non-scaling-stroke` so a thread stays a thread however far it is pulled). At a
phone's width the wide field would close into a wash, so a `<source>` hands the narrow one over
under 640. The narrow one also keeps more of its strength across the page (`--dim .8`): a wide hero
sets its words in five columns and the field has the rest of the page to be seen in, so there it
gives that side up; a phone has no other side.

**The fade and the dimming are masks, not a wash of the page colour.** That is why one file works
on the dark ground and on the surface band of the closing slab alike, and why nothing has to match
a hex at the seam.

**It is the one place in this layer with hex values in it** — `#63281A #A93A22 #C9442A #E8573A
#F0603F`, the brand's coral ramp. A file loaded through `<img>` cannot read the page's tokens.
`instrument.css` itself still carries no colour.

### Mounting it

It is a **background layer**, and the kit allows only a picture to be one (SR-6), so it is a
`<picture>`, a child of the section beside its `.wrap`, never inside it:

```html
<section class="hero hero--split" data-enter aria-labelledby="hero-h">
  <picture class="fibers" aria-hidden="true">
    <source media="(max-width: 639px)" srcset="fibers-narrow.svg">
    <img src="fibers.svg" alt="" width="1440" height="3116" decoding="async">
  </picture>
  <div class="wrap">…</div>
</section>
```

In the closing slab the same block takes `class="fibers fibers--faint"`, and `loading="lazy"`.
Add `fibers--flip` to read the same field the other way round, so no two fields on a page lean the
same way.

Two numbers in the CSS are there for the checker, not for the eye, and both must stay:

- **`.hero > .fibers` takes the hero's content box**, not the section
  (`top: calc(var(--nav) + var(--hgap)); bottom: calc(var(--hpadb) + var(--bar))`). The bar at the
  top of the page is fixed and nothing may stand under it for good (`collide`), and a ground that
  ends on the section's own bottom edge rather than on the line its words end on leaves a gap to the
  next section half the size of every other gap on the page (`section-gaps`).
- **`width` and `height` on the `<img>` match the file's own pixel size.** An `.svg` that states
  only a `viewBox` is 300×150 to a browser, and the page is then showing a 300px picture in a
  1440px box — an upscale to anything that measures it (`perf.md`).

### Where it is allowed

One field a page, in the hero, and a faint one in the closing slab. **Never over a photograph** —
the picture is the real room, and two images of the same thing fight. That is why `song.html`,
whose hero is a full-bleed photograph, carries the field only at its close.

This is the same rule the app's own hand-over sets for itself: full size on the screens that are
about the voice, barely there everywhere else. Put it on a third section of a page and it stops
being the voice and becomes wallpaper.

## How the four pages differ

Three developers building to one layer will make the same page three times unless each page is told
which instrument is *its* instrument. So each page leads with one, and borrows at most one other.

- **`index.html` — the facts page.** Its instrument is `.facts`, the four-fact row under the hero:
  the landing page is the one that has to state the deal, and those four facts *are* the deal. One
  `.inst` round the lesson photograph in `#lessons`, and the existing `picture-develops` moment on
  the band photograph stays as it is. No wave, no card row — the three goals there are already the
  kit's `.rows`, and turning them into a `.cardrow` would make `index` and `group` twins.
- **`song.html` — the wave page.** Its instrument is `.wave`, with the `.inst__head` label `Level`
  above it: this is the page about a phrase becoming a recording, so it is the one place the
  waveform is the subject rather than a motif. The hero is the full-bleed photograph with the words
  on the calm side; the four-fact row at its foot is a *different* four from `index`'s, written to
  the song path. The dealt moment is `pinned-chapters` over the three steps — do not also make those
  steps a `.cardrow`; the moment owns them.
- **`group.html` — the card-row page.** Its instrument is `.cardrow` at `--inst-cols: 3`, carrying
  what a room of other adults gives you that a one-to-one hour cannot. Split hero, words left, the
  room right, with `.inst--bare` on that photograph. No wave, no facts row: `group` is the page that
  argues, and a fact row would flatten the argument into bullets.
- **`schedule.html` — the rule page.** Its instrument is `.inst__rule`, used once as the ruler
  across the top of the week grid with the label `The week`, which is the one place on the site
  where a tick rule is literally what the content is. The week's slots are placeholders and carry
  `data-assumed`. No wave, no facts, no card row — the grid is already dense, and a second
  measuring device on top of it is noise.

`credits.html` takes none of it but the field: it is a list, and the rest of the layer would dress
up a legal page. The field is on all five, because it is the brand and not an instrument — the hero
on the four pages that open with words, the closing slab on every one.

Put differently — index states, song shows, group argues, schedule schedules. If two of the four
pages end up with the same lead instrument, one of them is wrong.

## What I decided against, and why

- **Numbers on the tick rule.** The references number theirs. Ours would be a measurement we have
  not taken, and the voice card bans that outright. The ticks stay a pitch.
- **Crosshairs converging on one object** (BusyBox). They only work when there is one small object
  at the centre of an empty field. Every picture we have is a room, and crosshairs over a room read
  as a gun sight.
- **An 11px label.** The brief asked for 11px; the kit's own rule is *nothing under 13px*, and the
  kit is what the gate enforces and what three other seats build against. 13px mono at `.16em` in
  capitals keeps all of the character and none of the argument.
- **Any hover of my own.** The kit ships a hover layer and the instruction is never to override it.
  My items are not links and have nowhere to go, so a 2px lift on them would be movement for its own
  sake. The layer is completely still.
- **A continuous hairline across the top of `.facts`.** It is what the brief says and it breaks the
  moment the row goes two-up. Four short rules, one per fact. The only place I went against the
  wording.
- **A numbered `.inst__label` like `Fragment 01`.** It is the most reference-accurate thing on the
  list and it invents a fact. Dropped.
- **A `.panel` or a fill behind `.cardrow` items.** The whole point of the reference's card row is
  that it is *not* carded. A fill would also make a third card style on pages that already have one.
- **A CSS ground layer, a grain, or a vignette behind the wave.** Explicitly out of scope, and the
  surface token already separates the figure from the page.
- **Letting the fibers drift.** The app's file animates them on a 7s loop, and the app has a rule
  that stops that loop the moment the singing stops. A page cannot know, so ours never move. It also
  keeps the layer inside its own promise: nothing here is fixed, nothing animates, nothing starts on
  scroll.
- **A fifth class for a crosshair, a corner badge, or a numbered corner.** Eight classes is already
  more than a page needs. The layer earns its keep by being short enough that nobody is tempted to
  improvise.

## For QA

`instrument.css` has no `position: fixed`, no `@keyframes`, no `transition`, no `:hover`, no
`animation` and no hex colour; the only hex values in the layer are the coral ramp inside
`fibers.svg` and `fibers-narrow.svg`, which `<img>` cannot take from the page. If a page fails `scroll-reveal`, `pinned`,
`scroll-linked` or `marquee`, it is not coming from this file. The two things most likely to come
from a *mis-use* of it are `busy-ground` (a label dropped onto the ticks) and `body-size` (a
`.facts__note` run past 11 words).
