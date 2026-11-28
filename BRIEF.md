# Brief — what this site is being rebuilt into

Written for myself from the owner's request of 27 Nov 2026 and the three reference
screenshots sent with it. This file is the prompt; `PLAN.md` is the build, `REPORT.md` the
hand-back.

## The request, in full

1. Take the look of the references, work out what makes them good, and adapt it to Voice
   Family — not copy it.
2. Build three further pages beside the landing page:
   - **write your own song** — the songwriting path,
   - **book a group lesson**,
   - **a schedule with a place you can reserve**.
3. Use the skills. Make the best version, not the safe one.
4. The owner is asleep. No questions, no waiting: decide, build, and write down every
   decision and every fact still missing.

## What the three references actually do

**Unicorn Studio** (near-black ground, coral→magenta field). The page's whole character comes
from one move: a *measuring layer* laid over the art — hairline rules, ruler ticks numbered
100…1100, corner ornaments, crosshairs, tiny mono labels. The art is loud; the instrument
around it is quiet and exact, and that contrast is the taste. Feature cards are flat, divided
by hairlines, four across, a bold micro-title and two lines under it.

**Questrade** (dark cinematic photograph, mint action). Two things to take: the **fact row
along the foot of the hero** — four short facts, each a number or a claim, set small and wide
apart — and the confidence of one big line over a real photograph of a real room.

**BusyBox** (black with a deep red field). Thin crosshair lines converge on one small object at
the centre; the nav is a line of words with an arrow-marked action; the headline sits low-left
instead of centred. The page feels like an instrument panel someone switched on.

**The common DNA: a dark room, one warm colour carrying all the light, and a precise technical
layer drawn over something organic.**

## How that becomes Voice Family, honestly

The brand is already a dark room with one warm colour: `#221714` ground, `#E8573A` coral. What
it has been missing is the instrument.

- **The measuring layer is ours by right.** This school records every lesson, writes it out,
  checks each quote against the audio word for word and cuts it into fragments. Ruler ticks,
  hairlines and small mono labels are not decoration here — they are what a timeline over a
  recording looks like. That layer goes around every frame on every page: corner crops, a tick
  rule under the hero, mono labels naming what you are looking at.
- **The field stays a photograph, and the one generative shape is a waveform.** The kit's rule
  is that shader fields and scenes belong to tech pages and that a school gets photographs; a
  glowing gradient would also be a picture of nothing. The organic thing under the instrument
  is instead a real voice: a waveform/level figure drawn to the shape of a recorded phrase.
- **The fact row from Questrade is taken as it is**, because the facts exist: in the studio or
  over video · every lesson recorded · never more than 6 exercises a day · nothing published
  until the teacher has read it.
- **The headline goes low-left** on the pages that carry a photograph, and the nav's action
  takes the arrow.
- **No marquee, no carousel, no tilt, no shader, no scene.** The movement on each page is the
  kit's hero entrance plus one dealt moment, and the hover layer.

## The four pages

| page | what it sells | the one action |
|---|---|---|
| `index.html` | one-to-one lessons for adults, in the studio or over video | Book a trial lesson |
| `song.html` | writing a song of your own, from a phrase to a finished recording | Start your song |
| `group.html` | a group lesson: singing with other adults in one room | Book a group lesson |
| `schedule.html` | the week, and holding a place in it | Hold a place |

`credits.html` keeps the licence list and follows the same nav and footer.

Each page is its own build under the kit: its own dealt hero, its own dealt moment, its own
gate run. What they share is the brand block, the nav, the footer and the instrument layer.

## What must not be invented

No price, no address, no teacher's name, no student count, no review, no founding year — none
of it is in the brief, and none of it goes on a page. Two exceptions, both marked
`data-assumed` in the markup and both listed in the report:

- the **week grid** on `schedule.html` ships with placeholder slots, because a schedule page
  without a schedule teaches nothing about the mechanism; the owner swaps the slots and the
  page is done;
- any **group size** the group page needs to describe a room of people.

Everything else is said in terms of what is genuinely true of the method: the recording, the
verbatim quote check, the teacher's approval before anything is published, the three goal
families (warm-up, tension, challenge), the hard cap of 6 exercises a day.

## Done looks like

Four pages plus credits, every one of them `GATE: PASS`, clean in `check.mjs` at 1440, 1024,
820, 768 and 390, `copy-lint` without a FAIL, one nav and one footer across all five, every
stand-in photograph credited, and a report that lists what the owner has to send before this
goes live.
