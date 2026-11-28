# Voice Family — site plan

Five pages: the landing page, three pages of their own (songwriting, groups, the schedule) and the
licence page. `BRIEF.md` is the brief the three new pages were built to and the reading of the
owner's references; `DESIGN.md` is the look and `instrument.css` the stylesheet that carries it;
`copy/` holds the written text each page was set from; `PHOTOS.md` lists every photograph and what
it stands in for; `WORKFLOW.md` is how the work was divided.

**Line 1 — kind:** service, on every page. A vocal school for adults: the teacher's time is what is
hired, in the studio and over video. Site action: **Book a trial lesson**; each page asks for the
thing that page is about (Start your song, Book a group lesson, Hold a place).

## Line 2 — the deal

Dealt once for the site and kept on all five pages, so the five read as one company:

Palette **the client's own**, through `start.mjs brand` (#221714 ground, #2E1F1A surface, #E8573A
coral, #F7EDE9 ink, #C4AFA8 muted) rather than a dealt one — the school already ships an app built
on exactly these tokens, and the site has to read as the same thing; the dealt `oxblood-grey` stone
ground would have broken that. Type `newsreader` (Newsreader / Hanken Grotesk), the first pairing
dealt for a service studio, and Newsreader is already the brand's display face. Nav `nav-split`
(`nav-mega` re-dealt: its panel wants a picture card and no photograph is spare). Footer
`footer-dark` (`footer-visit` re-dealt: it sets the address large and the brief gives no street or
district). Close `close-type` on every page. Rhythm `dark-band` · buttons `solid` · mark `dots`.

Dealt per page, so no two pages open the same way:

| page | hero | moment | why that one |
|---|---|---|---|
| `index.html` | `split` | `picture-develops` | the print coming up in the tray, on the room photograph: the lesson arriving after the fact |
| `song.html` | `photo` (full bleed, the fact row docked above its foot) | `pinned-chapters` | three steps that hold still while you read them is what a songwriting lesson is |
| `group.html` | `split` (`film` re-dealt: no film exists) | `photo-chapters` | three rooms, one after another: the warm-up, the singing, the recording |
| `schedule.html` | `split`, with the float card over the picture | `word-highlight` | the sentence that says what holding a place means, lifted word by word |
| `credits.html` | `split` | `word-highlight` | the only moment the dealer offers that needs no photograph of its own |

**The field of threads** (`.fibers`, `fibers.svg`, `tools/fibers.mjs`) is the brand itself, taken
from the school's own app: the curves of the app's `Вариант 4 Волокна` screen, kept in its 390x844
units. In the app they move only while someone sings; a page has no sound, so here they stand
still. One field a page, in the hero, and a faint one in the closing slab — never over a
photograph, which is why `song.html` carries it only at its close. It is a background layer, so it
is a `<picture>` beside the `.wrap`, and a second, sparser file takes over under 640.

**The instrument layer** (`instrument.css`, `DESIGN.md`) is this build's one addition to the kit:
hairlines, corner crops, a tick rule and small tracked mono labels, laid over the photographs and
over one waveform. It is the owner's three references read honestly — the school records every
lesson, writes it out, checks each quote word for word and cuts it into fragments, so a tick rule
over a recording is the mechanism, not an ornament. It adds no colour and no font: every value
resolves to a token already on `:root`.

**Voice card.** Sensory facts, second person, present tense (`copy-registers.md` 7), borrowing the
mechanism in verb-led steps from 2. Pairs: exact, not poetic; close, not chummy. Person: "you" for
the singer, "your teacher" for the work. Sentences mostly 8 to 18 words. No humour. House words:
lesson, recording, fragment, practice, exercises — the same word every time. Never: virtue words
about ourselves, a pun on the name, a number nobody measured.

## Screens

### `index.html` — 5 sections, 6 screens

| # | id | the one idea | picture | screens |
|---|---|---|---|---|
| 1 | `hero` | voice lessons for adults, in the studio or over video | a microphone in a warm, low-lit room, the field of threads behind the words, the four-fact row docked at its foot | 1 |
| 2 | `lessons` / `week` | what a lesson works on, then the week it sets up | a score on a lit stand inside the instrument; row 2 the three goals, on the middle line of their own screen | 2 (`.g2`) |
| 3 | `lesson-back` | the lesson comes back in your teacher's own words | the room, across the wrap, on the inverse ground + `picture-develops` | 1 |
| 4 | `booking` | book a trial lesson | the form (the one picture-less section, waived) | 1 |
| 5 | `footer.closing` | ask once more | `close-type` + `footer-dark` | 1 |

### `song.html` — 5 sections, 6 screens

| # | id | the one idea | picture | screens |
|---|---|---|---|---|
| 1 | `hero` | songwriting for adults who sing | a full-bleed studio, the words on a floating panel | 1 |
| 2 | `steps` | the three steps of a songwriting lesson | three photographs held in place while the steps read, `pinned-chapters` | 2 |
| 3 | `fragments` | what comes back, and what you write against | the waveform: one spoken phrase, loud start, a breath, a long tail | 1 |
| 4 | `start` | your first songwriting lesson | the form (waived) | 1 |
| 5 | `footer.closing` | ask once more | `close-type` | 1 |

### `group.html` — 5 sections, 7 screens

| # | id | the one idea | picture | screens |
|---|---|---|---|---|
| 1 | `hero` | group lessons for adult singers | the studio with the float card over it | 1 |
| 2 | `room` | singing next to other people | three rooms in turn, `photo-chapters` | 3 |
| 3 | `after` | your recording after a group lesson | the three goals under the tick rule (waived: no licensed photograph of adults singing together) | 1 |
| 4 | `book` | booking a group lesson | the form (waived) | 1 |
| 5 | `footer.closing` | ask once more | `close-type` | 1 |

### `schedule.html` — 4 sections, 5 screens

| # | id | the one idea | picture | screens |
|---|---|---|---|---|
| 1 | `hero` | lesson times for adults | the studio with the "places open this week" card | 1 |
| 2 | `week` | pick a time and hold it | the statement, then the week's slots under the tick rule | 2 (two composed screens at 1024 and up, one flowing column under it) |
| 3 | `hold` | three steps, and your teacher does the third | the request form (waived) | 1 |
| 4 | `footer.closing` | ask once more | `close-type` | 1 |

### `credits.html` — 2 sections, 3 screens

The licence page: hero, then all nine photographs with the author linked to the Wikimedia Commons
file and the licence to its deed. It is the one page with no phone action bar — the bar observes
every twin of its own button, and the closing button is one, which the checker then read as a
button that starts on scroll.

## What the pages do not have, and why

No prices, no address, no hours, no teacher's name, no review, no student count: the brief gives
none of them and every one of those sections would have had to be invented.

Two things are assumed and marked `data-assumed` on the page, because the schedule page cannot
exist without them: **the week's slots** (day, hour, format, places left) and **a group's size**.
Both are the owner's to replace; the week list carries a comment saying exactly how.

**The hard fact on every first screen:** a practice day is never more than 6 exercises — the
product's own hard cap (`n ≤ 6`, the ring law in `spec/00-foundation.md`). Flagged in the report
for the owner to confirm in school terms.
