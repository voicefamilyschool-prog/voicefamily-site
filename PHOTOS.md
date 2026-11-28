# Photographs — what each frame on the three new pages loads

Photo editor's hand-over. Every file below was found with `photos.mjs search` on Wikimedia
Commons, **opened at full size before it was accepted**, and written to `assets/img/` by
`photos.mjs fetch`. Every one is a **stand-in**: nothing on a page says so, no caption goes
under any picture, and the credit goes in the one footer line.

Three frames are already on `index.html` and are listed again at the foot of the table, because
the credits line has to carry them too.

## The table

| page | frame | file (paste `assets/img/<file>`) | what it shows | photographer | licence | the photograph the owner should shoot in its place |
|---|---|---|---|---|---|---|
| `song.html` | hero, full bleed | `photo-f105241506.jpg` (+ `-1280`, `-960`, `-500`) | a dark, warm room: a condenser microphone on a stand, a keyboard below it, a desk behind; the left third and the top are empty and dark | Dejan Krsmanovic | CC BY 2.0 | the school's own room at night, landscape, 1x lens, one lamp, the left third left empty for the words |
| `song.html` | chapter 1 — a phrase being written down | `photo-f63530819.jpg` (+ `-960`, `-500`) | one adult hand writing a line in a ruled notebook, dark ground behind | Tookapic | CC0 | a student's own notebook, the teacher's phrase half-written, shot from the side at the table |
| `song.html` | chapter 2 — hands at an instrument | `photo-f190057464.jpg` (+ `-960`, `-500`) | adult hands on the neck of an acoustic guitar, warm low light, no face | Shixart1985 | CC BY 2.0 | the teacher's hands at the studio piano, same lamp, same height |
| `song.html` | chapter 3 — a microphone, ready | `photo-f191180461.jpg` (+ `-960`, `-500`) | a small condenser microphone on a boom arm in a warm, low-lit room, everything behind it out of focus | Shixart1985 | CC BY 2.0 | the school's own microphone set for a take, nobody in the frame |
| `group.html` | hero, split | **not filled — see "What I could not find"** | — | — | — | six to ten adults singing in the school's room, shot wide from the door, faces whole, one light |
| `group.html` | chapters 1–3 (or 1–5) | **not filled — see "What I could not find"** | — | — | — | the same room three ways: the circle of chairs before anyone arrives, the group mid-phrase, one pair of singers listening |
| `group.html` | fallback, if the gate needs a picture before the shoot | `photo-f202943130.jpg` (+ `-960`, `-500`) | two adult hands playing an upright piano, warm wood, no face | Candeadly | CC BY 4.0 | the accompanist's hands at the school's piano during a group lesson |
| `schedule.html` | hero, split | `photo-f137513063-960.jpg` (+ `-500`) | a quiet panelled room, ready: a grand piano with the lid up and a score on the stand, a plain door to the right, an oak floor, nobody in it | Andrea Bastoni | CC BY-SA 4.0 | the school's own room photographed empty and set for the next lesson, portrait, from the doorway |
| `index.html` | hero (already placed) | `photo-f186065728-960.jpg` (+ `-500`) | a microphone on a stand in a warm, low-lit room | Shixart1985 | CC BY 2.0 | the school's own microphone in the studio |
| `index.html` | `#lessons` (already placed) | `photo-f48336690.jpg` (+ `-960`, `-500`) | a score open on a music stand under a lamp | ACBahn | CC BY-SA 4.0 | the teacher's own score on the studio stand |
| `index.html` | `#lesson-back` band (already placed) | `photo-f78766518-960.jpg` (+ `-500`) | a piano by a window, sheet music open | Johannes Teichert | CC BY 3.0 | the room a lesson happens in, from the door |

## Alt text to use (write it new — the Commons title names somebody else's place)

- `photo-f105241506` — "A microphone and a keyboard in a warm, low-lit recording room"
- `photo-f63530819` — "A hand writing a line of a song in a ruled notebook"
- `photo-f190057464` — "Hands holding a chord on the neck of an acoustic guitar"
- `photo-f191180461` — "A small condenser microphone on a boom arm in a low-lit room"
- `photo-f202943130` — "Two hands playing the keys of an upright piano"
- `photo-f137513063` — "A grand piano with a score on the stand in a quiet, panelled room"

Keep `data-source="stand-in"` and set `data-subject` to the subject in plain words
(`"a microphone in a studio room"`, `"a hand writing in a notebook"`, …), the way `index.html`
already does it.

## The markup `fetch` printed (paste it, then set alt, sizes and data-subject)

```html
<!-- song.html hero, full bleed: <img class="hero__bg">, a direct child of the section beside its .wrap -->
<img src="assets/img/photo-f105241506.jpg" srcset="assets/img/photo-f105241506-500.jpg 500w, assets/img/photo-f105241506-960.jpg 960w, assets/img/photo-f105241506-1280.jpg 1280w, assets/img/photo-f105241506.jpg 1920w" sizes="(max-width: 639px) 194vw, 100vw" width="1920" height="1239" alt="…" fetchpriority="high" decoding="async" data-phone-fill data-source="stand-in" data-subject="…">

<!-- song.html chapters 1-3 -->
<img src="assets/img/photo-f63530819.jpg" srcset="assets/img/photo-f63530819-500.jpg 500w, assets/img/photo-f63530819-960.jpg 960w, assets/img/photo-f63530819.jpg 1280w" sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw" width="1280" height="853" alt="…" loading="lazy" decoding="async" data-source="stand-in" data-subject="…">
<img src="assets/img/photo-f190057464.jpg" srcset="assets/img/photo-f190057464-500.jpg 500w, assets/img/photo-f190057464-960.jpg 960w, assets/img/photo-f190057464.jpg 1280w" sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw" width="1280" height="853" alt="…" loading="lazy" decoding="async" data-source="stand-in" data-subject="…">
<img src="assets/img/photo-f191180461.jpg" srcset="assets/img/photo-f191180461-500.jpg 500w, assets/img/photo-f191180461-960.jpg 960w, assets/img/photo-f191180461.jpg 1280w" sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw" width="1280" height="853" alt="…" loading="lazy" decoding="async" data-source="stand-in" data-subject="…">

<!-- schedule.html hero, in the split's .hero__media frame -->
<img src="assets/img/photo-f137513063-960.jpg" srcset="assets/img/photo-f137513063-500.jpg 500w, assets/img/photo-f137513063-960.jpg 960w" sizes="(max-width: 1023px) 100vw, 50vw" width="960" height="1280" alt="…" fetchpriority="high" decoding="async" data-source="stand-in" data-subject="…">

<!-- group.html fallback -->
<img src="assets/img/photo-f202943130.jpg" srcset="assets/img/photo-f202943130-500.jpg 500w, assets/img/photo-f202943130-960.jpg 960w, assets/img/photo-f202943130.jpg 1280w" sizes="(max-width: 639px) 188vw, (max-width: 1023px) 100vw, 50vw" width="1280" height="853" alt="…" loading="lazy" decoding="async" data-source="stand-in" data-subject="…">
```

## What I could not find, and why

**`group.html` — several adults singing together in one room. Not filled.** I searched
Wikimedia Commons eleven ways (`choir rehearsal`, `chamber choir rehearsal`, `choir practice
room`, `choir room`, `choir singing`, `community choir`, `vocal ensemble singing`, `singing
workshop`, `singers rehearsing studio`, `people singing together`, `singing together room`) and
opened every plausible frame at full size. Each one failed on a rule the brief sets:

- **Churches.** The Idstein set (`f162679007`, `f163914781`, `f175002743`, `f112350775`) is the
  closest in grade — a dark, warm stone hall — but a crucifix is in the frame, an altar with
  candles and flowers stands behind the singers, and at full size every face is sharp and
  identifiable. On a page selling group lessons those people would read as this school's
  students. That is the testimonial the brief forbids.
- **Stages and festivals.** `f28447928` (a community choir in head-to-toe violet, outdoors),
  `f87354681` (a festival stage under a banner), `f58248276` (a field, children, an RSPB flag),
  `f195874563` (printed T-shirts, a YAMAHA drum kit). Wrong light, wrong colour, other people's
  branding.
- **Institutions.** `f6731871` (sixty professional singers in a broadcaster's studio, the
  broadcaster's initials on the back wall), `f105394114` (a museum gallery hung with somebody
  else's paintings), `f191250191` (a phone snapshot through glass with a venue sign in it).

**`group.html` — three to five photographs of the same room. Not filled.** One coherent set of
music-school rooms exists on Commons, shot by one photographer in one light (Palazzo Stauffer,
Cremona). I accepted exactly one frame from it and rejected the rest at full size:

- `f137513081` (class room) — a red tote bag with the foundation's "S" mark in the frame.
- `f137513058` (study room, chairs set for several people — the frame the group page wants) —
  the same mark on a blue tote on a coat stand.
- `f137513072` (an antechamber with a studio door, deep red cushions) — "Sala Stradivari"
  lettered on the door wall.
- `f137513071` (concert hall) — "STEINWAY & SONS" readable across the fallboard.
- `f130851196` (the courtyard) — a recognisable palazzo; it would read as the school's address,
  and the brief gives none.

`f137513063` is the one clean frame of that set and it is on `schedule.html`.

**So the group page is the owner's one unavoidable shoot.** Half an hour at the end of a real
group lesson, with everyone's written permission: the room wide from the door before anyone
arrives, the group mid-phrase, two singers listening, the teacher's hands at the piano. Until
then the page can run on the fallback frame above plus type, and the report should say the
group page is the first thing to replace.

Other frames rejected at full size, so nobody re-finds them: `f201212747` (blue and magenta LED
wash, a maker's name on the speakers, a screaming mannequin head), `f68501837` (a landmark
studio in a converted church), `f69598545` (a bordered black-and-white archive scan),
`f176470880` (a bright broadcast studio with people behind the glass), `f25044312` (a pop filter
that is nothing but a RØDE logo), `f134047244` (three microphones on black, cold and violet),
`f17114225` (a child's hands, a maker's decal), `f120768421` (a cluttered room, a cat, four
brand names), `f105839695` (a fluorescent practice cell with a maker's plaque), `f3814802`
(a maker's name on the fallboard), `f34475011` (blue carpet, strip lights), `f180279027`
(purple stage light, a Fender logo, a band T-shirt), `f4755910` (a flat snapshot of a theatre
hall), `f8957255` (a 1920s mansion interior in black and white), `f202323019` (lit entirely in
blue).

## Two things the next seats need to know

1. **`ffmpeg` is not on this machine.** `photos.mjs fetch` therefore wrote **JPEG, not WebP**
   (PH-27 asks for WebP or AVIF), and it could not cut the 780×975 phone crop for either hero.
   The `sizes` attribute above carries the phone term that covers the same 4:5 box, which is the
   script's own fallback, so the pages work; `perf.mjs` and `gate.mjs` may still say the format
   is JPEG. Installing `ffmpeg` and re-running the same `fetch` command fixes both.
2. **The schedule hero tops out at 960 px wide.** The 1280 and 1920 files of `f137513063` are
   572 KB and 1,465 KB, over the 400 KB hero cap, so `fetch` left them out of the `srcset`. It
   is sharp at 960 in a half-width split column; it is not a full-bleed frame.

Page weight for all nine photographs in the folder together is about 1,522 KiB at 1440. Spread
over four pages no single page comes near the 2,400 KiB that `perf.mjs` fails on.

## The credits step — still to run, after the pages exist

`photos.mjs credits` reads the pages to decide what to credit, so it cannot finish until
`song.html`, `group.html` and `schedule.html` reference their files. Run it **last**, from this
folder:

```bash
node "/Users/aktobuk/Library/Application Support/Claude/local-agent-mode-sessions/02dfeb5b-6bba-431b-8095-d371aa38ef97/801df4b7-d7dc-4865-aade-dd839dca0862/rpm/plugin_01FYN96uVQEq3X5cowCGhP3L/skills/taste-skill/scripts/photos.mjs" credits --out . --write
```

It rewrites `credits.html` and prints the one footer line. Today, with only `index.html`
built, it credits three photographers and lists the other ten as "not on the page". After the
three pages land it must list **every** name below — a missing credit on a CC BY or CC BY-SA
photograph is a licensing fault, not a cosmetic one.

Everything accepted is already recorded, with photographer, licence and source page, in
`.taste-skill/found.json` and `assets/img/credits.json`:

| id | photographer | licence |
|---|---|---|
| f186065728 | Shixart1985 | CC BY 2.0 |
| f48336690 | ACBahn | CC BY-SA 4.0 |
| f78766518 | Johannes Teichert | CC BY 3.0 |
| f105241506 | Dejan Krsmanovic | CC BY 2.0 |
| f63530819 | Tookapic | CC0 |
| f190057464 | Shixart1985 | CC BY 2.0 |
| f191180461 | Shixart1985 | CC BY 2.0 |
| f202943130 | Candeadly | CC BY 4.0 |
| f137513063 | Andrea Bastoni | CC BY-SA 4.0 |

`assets/img/credits.json` also still holds four entries from an earlier run whose files are not
on disk (`f164111215`, `f58147931`, `f98568760`, `f8957255`). `credits` ignores anything a page
does not load, so they are harmless; leave them.
