# Bookkeeping Practice Games

![Tests](https://github.com/VioletActual/aat-bookkeeping-games/actions/workflows/tests.yml/badge.svg)

> Two browser-based practice activities for AAT Level 2 bookkeeping, built as a Moodle plugin. Submitted for the Accountancy Learning second-round technical task.

## At a glance

| | |
|---|---|
| **What it is** | A Moodle `local` plugin with two learner activities |
| **The activities** | **Balance It** (a fix for a real barrier) and **Debit or Credit** (new active practice) |
| **Built with** | PHP (Moodle plugin), plain JavaScript, CSS |
| **Runs** | Entirely in the learner's browser. No server, database or API keys |
| **Tested on** | A local Docker Moodle 4.5 |
| **Automated tests** | Yes, in `local_bkgames/tests`, run on every push by GitHub Actions |

## The task

Explore the three bookkeeping courses, set up a local Moodle, and build and deploy a small, genuine improvement for an adult learning bookkeeping on their own, keeping it clean, accessible, and easy for non-technical tutors to maintain.

## What I found

I went through all three courses as a learner first. The headline finding, and the thing I fixed:

| What I found | Why it matters | What I did |
|---|---|---|
| The "Unlimited Practice" for balancing T-accounts is a **macro spreadsheet**: it needs a download, Excel, and a hidden setting switched on | A learner on a **phone, Mac or Chromebook cannot use it**, and the team likely fields "it won't open" messages | Rebuilt it as a browser activity, **Balance It** |
| Double entry is taught thoroughly but mostly **passively** (videos, notes, quizzes) | Learners read about it but get little active recall, which is what makes it stick | Built **Debit or Credit**, quick active practice with instant feedback |

I also noted some smaller things (a quiz that awards full marks for ticking every box, the read-aloud bar restarting instead of resuming, an inconsistent macros note between courses). I left these as observations rather than over-reaching on a small task.

## What I built

### Balance It (the fix)
The same T-account balancing practice as the spreadsheet, rebuilt to run in any browser. A brand new question every time, nothing to download, works on a phone. Same learning, no barrier.

### Debit or Credit (new practice)
A transaction appears and the learner picks which account to debit and which to credit. Instant plain-English feedback, points and a streak. Practises the single most-examined Level 2 skill, actively.

## How it helps

- **Learners:** practice that opens instantly on any device, with feedback that teaches rather than just marks.
- **Tutors:** add or edit questions in one plain file, no developer needed. See `local_bkgames/TUTOR_GUIDE.md`.
- **The team:** fewer support queries, nothing to keep running, and no learner data to look after (only a best score, kept on the learner's own device).

## How it's built

A small Moodle `local` plugin written from scratch. All the game logic runs in the browser in plain JavaScript, so there is no server, database or API key to manage. The styling is scoped to the plugin so it cannot affect the rest of the site.

| Path | What it is |
|---|---|
| `local_bkgames/play.php`, `index.php` | Moodle pages that host each game |
| `local_bkgames/js/doubleentry.js` | Debit or Credit game logic |
| `local_bkgames/js/taccount.js` | Balance It generator and checker |
| `local_bkgames/js/questions_doubleentry.js` | The question bank a tutor edits |
| `local_bkgames/styles/game.css` | Styling, scoped to the plugin |
| `local_bkgames/tests/` | Automated tests |
| `local_bkgames/TUTOR_GUIDE.md` | Non-technical guide to editing questions |

> Note: the plugin currently sits in a `local_bkgames/` subfolder. A tidy-up I would do next is move it to the repository root so it clones straight in as a Moodle plugin.

## What I used

| Area | Tech |
|---|---|
| Moodle plugin | PHP, Moodle `local` plugin structure |
| Game logic and UI | Plain JavaScript, HTML, CSS (no frameworks) |
| Tests and CI | Node, jsdom, GitHub Actions |
| Environment | Docker (local Moodle 4.5), Git / GitHub |

## Testing

`local_bkgames/tests` holds an automated suite that loads the real game code and checks the double-entry scoring, the wrong-answer handling, and the T-account maths across 30 random cases. It runs locally and on every push via GitHub Actions.

```
cd local_bkgames/tests
npm install
node games.test.js
```

## Accessibility and privacy

Keyboard operable, high-contrast colours, feedback never relies on colour alone, and it respects reduced-motion. No learner data leaves the browser; only a personal best is stored locally.

## Run it locally

1. Copy `local_bkgames` into your Moodle at `moodle/local/bkgames`.
2. Log in as admin and visit Site administration; Moodle installs it.
3. Open `/local/bkgames/index.php`, or link each game from a course with a URL resource.

## With more time

- Move the JavaScript to Moodle's standard module format and add server-side tests.
- Make Debit or Credit a proper question type so scores feed the gradebook.
- A class leaderboard, left out for now because storing learners' names and scores centrally brings data-protection duties and would need consent first.
- Move the plugin to the repository root (see note above).
