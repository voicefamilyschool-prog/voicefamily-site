# The team that builds this

The owner asked for a team rather than one pair of hands. This is who is on it, what each
one owns, and the order they run in. It is executed by the Workflow tool as eight agents in
four phases; everything here is also true if a human picks up a seat.

## Why phases and not eight agents at once

Two hard constraints shape the team:

1. **One Chrome at a time.** Every check the kit ships (`check.mjs`, `consistency.mjs`,
   `gate.mjs`, `perf.mjs`, `shoot.mjs`) starts its own headless Chrome on a fixed port. Two
   at once fight over the port and give false results. So exactly one seat runs a browser,
   and it runs last, page by page.
2. **One look, four pages.** If three developers each invent their own instrument layer the
   site stops being one site. So the look is decided and written as CSS *before* any page is
   built, and the builders are given it, not asked for it.

## Phase 1 — Direction (three seats, at the same time)

| seat | owns | hands over |
|---|---|---|
| **Art director** | the look taken from the references: the measuring layer (corner crops, tick rules, mono labels), the hero fact row, the hairline card row | `instrument.css` and `DESIGN.md`, with every class named and a worked example of each |
| **Writer** | the words of all three new pages, inside `copy.md` and the voice card on `PLAN.md` | `copy/song.md`, `copy/group.md`, `copy/schedule.md`, each already passing `copy-lint.mjs` |
| **Photo editor** | every stand-in photograph the three pages need, looked at full size, licence recorded | the files in `assets/img/`, the entries in `.taste-skill/found.json`, and `PHOTOS.md` saying which file each page and each frame uses |

No one in this phase starts a browser, and no one writes a page.

## Phase 2 — Build (three seats, at the same time)

One developer per page, each writing one file and no other:

| seat | file | dealt hero | dealt moment |
|---|---|---|---|
| **Dev A** | `song.html` | `photo` — full bleed, the words on the calm side, the four-fact row at its foot | `pinned-chapters` (three steps) |
| **Dev B** | `group.html` | `split` — the words left, the room right | `photo-chapters` |
| **Dev C** | `schedule.html` | `split` with the float card showing the next free slot | `word-highlight` |

Each builds to the kit's recipes from `sections-library.md`, takes the copy as written, takes
the photographs as assigned, and mounts the instrument layer by its class names. None of them
runs a browser either: a page that renders wrong is the next phase's problem, and finding that
out costs one Chrome, not three.

## Phase 3 — The site, not the pages (one seat)

**Lead.** Re-dresses `index.html` into the same direction, then makes the nav and the footer
identical across all five pages (`index`, `song`, `group`, `schedule`, `credits`), with the
page you are on marked. This seat is the one that can say "these four pages are one site".

## Phase 4 — Checks (one seat, sequential)

**QA.** Page by page, in one Chrome at a time: `copy-lint`, `check.mjs` at five sizes,
`consistency.mjs` at five widths and at 320, then arm and run `gate.mjs`. Fixes what it finds,
or writes a waiver with a reason when the kit's own recipe is the cause. Nothing is called
done before its own `GATE: PASS`.

## What the team may not do

Invent a price, an address, a teacher's name, a group size, a review or a timetable. The two
placeholders that do ship (`schedule.html`'s week grid, any group size) carry `data-assumed`
in the markup and are listed in `REPORT.md` for the owner to replace.
